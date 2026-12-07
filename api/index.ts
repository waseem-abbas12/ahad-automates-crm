import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ensureSchema, hasDatabaseUrl, query, queryOne } from './db.js';

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || 'ahad_crm_super_secret_jwt_key_2026';

interface AuthenticatedRequest extends Request {
  userId?: string;
  userEmail?: string;
}

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '2mb' }));

function calculateScore(lead: any): { score: number; level: 'High' | 'Medium' | 'Low' } {
  let score = 30;
  if (lead.website_quality === 'Good') score += 15;
  else if (lead.website_quality === 'Fair') score += 5;

  if (lead.google_ads_running) score += 15;
  if (lead.meta_ads_running) score += 15;
  if (lead.online_booking === 'Yes') score += 10;
  if (lead.service_24_7 === 'Yes') score += 5;
  if ((lead.reviews_count || 0) >= 20) score += 5;
  if ((lead.rating || 0) >= 4.5) score += 5;

  const finalScore = Math.max(0, Math.min(100, score));
  const level = finalScore >= 70 ? 'High' : finalScore >= 40 ? 'Medium' : 'Low';
  return { score: finalScore, level };
}

function parsePainPoints(raw: any): string[] {
  if (Array.isArray(raw)) return raw.map(String).filter(Boolean);
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
    } catch {
      return raw ? [raw] : [];
    }
  }
  return [];
}

function formatLead(row: any) {
  if (!row) return null;
  return {
    ...row,
    google_ads_running: Boolean(row.google_ads_running),
    meta_ads_running: Boolean(row.meta_ads_running),
    pain_points: parsePainPoints(row.pain_points),
  };
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

async function requireDb(_req: Request, res: Response, next: NextFunction) {
  if (!hasDatabaseUrl()) {
    return res.status(503).json({
      error: 'DATABASE_URL is not configured. Connect Neon/Postgres on Vercel to enable live sync.',
    });
  }
  try {
    await ensureSchema();
    next();
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Database initialization failed' });
  }
}

function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const apiKey = req.headers['x-api-key'] as string | undefined;
  if (process.env.CRM_API_KEY && apiKey && apiKey === process.env.CRM_API_KEY) {
    req.userId = 'usr-demo-001';
    req.userEmail = 'waseem000094@gmail.com';
    return next();
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      req.userId = decoded.userId;
      req.userEmail = decoded.email;
      return next();
    } catch {
      // fall through
    }
  }

  req.userId = 'usr-demo-001';
  req.userEmail = 'waseem000094@gmail.com';
  next();
}

// Health
app.get('/api/health', async (_req: Request, res: Response) => {
  if (!hasDatabaseUrl()) {
    return res.status(503).json({ status: 'unconfigured', database: 'missing DATABASE_URL' });
  }
  try {
    await ensureSchema();
    await query('SELECT 1');
    res.json({ status: 'ok', time: new Date().toISOString(), database: 'Postgres Connected' });
  } catch (err: any) {
    res.status(500).json({ status: 'error', error: err?.message || 'DB check failed' });
  }
});

// Auth
app.post('/api/auth/login', requireDb, async (req: Request, res: Response) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  const user = await queryOne('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ userId: user.id, email: user.email, name: user.full_name }, JWT_SECRET, { expiresIn: '7d' });
  const profile = await queryOne('SELECT * FROM profiles WHERE user_id = $1', [user.id]);
  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      companyName: user.company_name,
      profile: profile || { daily_target: 20, followup_interval_days: 3, monthly_target: 300 },
    },
  });
});

app.post('/api/auth/register', requireDb, async (req: Request, res: Response) => {
  const { email, password, fullName, companyName } = req.body || {};
  if (!email || !password || !fullName) {
    return res.status(400).json({ error: 'Email, password, and name are required' });
  }
  const existing = await queryOne('SELECT id FROM users WHERE LOWER(email) = LOWER($1)', [email]);
  if (existing) return res.status(409).json({ error: 'Account already exists with this email' });

  const userId = makeId('usr');
  const passwordHash = bcrypt.hashSync(password, 10);
  await query(
    'INSERT INTO users (id, email, password_hash, full_name, company_name) VALUES ($1, $2, $3, $4, $5)',
    [userId, email, passwordHash, fullName, companyName || '']
  );
  await query(
    'INSERT INTO profiles (user_id, daily_target, followup_interval_days, monthly_target) VALUES ($1, 20, 3, 300)',
    [userId]
  );
  await query(
    'INSERT INTO custom_settings (user_id, stages_json, sources_json, task_types_json, channels_json) VALUES ($1, $2, $3, $4, $5)',
    [
      userId,
      JSON.stringify(['New', 'Researched', 'Ready to Contact', 'Contacted', 'Replied', 'Interested', 'Call Booked', 'Proposal', 'Won', 'Lost']),
      JSON.stringify(['LinkedIn', 'Google Maps', 'Facebook Ads', 'Referral', 'Manual', 'Inbound', 'Website']),
      JSON.stringify(['Follow-up', 'Call', 'Email', 'Demo', 'Proposal', 'Research', 'Other']),
      JSON.stringify(['Email', 'Phone', 'WhatsApp', 'SMS', 'LinkedIn', 'Other']),
    ]
  );

  const token = jwt.sign({ userId, email, name: fullName }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: userId, email, fullName, companyName } });
});

app.get('/api/auth/me', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const user = await queryOne('SELECT id, email, full_name, company_name, created_at FROM users WHERE id = $1', [userId]);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const profile = await queryOne('SELECT * FROM profiles WHERE user_id = $1', [userId]);
  res.json({ user, profile });
});

// Leads
app.get('/api/leads', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const rows = await query('SELECT * FROM leads WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
  res.json(rows.map(formatLead));
});

app.get('/api/leads/due-followups', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const rows = await query(
    `SELECT * FROM leads
     WHERE user_id = $1
       AND lead_status = 'Active'
       AND pipeline_stage NOT IN ('Replied', 'Interested', 'Call Booked', 'Proposal', 'Won', 'Lost')
       AND COALESCE(followup_stage, 0) BETWEEN 1 AND 3
       AND (
         (next_followup_at IS NOT NULL AND next_followup_at <= NOW())
         OR (next_followup_at IS NULL AND last_contact_at IS NOT NULL AND last_contact_at <= NOW() - INTERVAL '3 days')
       )
     ORDER BY COALESCE(next_followup_at, last_contact_at) ASC`,
    [userId]
  );
  res.json(rows.map(formatLead));
});

app.get('/api/leads/:id', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const lead = await queryOne('SELECT * FROM leads WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });

  const [tasks, outreach, notes, appointments] = await Promise.all([
    query('SELECT * FROM tasks WHERE lead_id = $1 ORDER BY due_date ASC', [lead.id]),
    query('SELECT * FROM outreach WHERE lead_id = $1 ORDER BY sent_at DESC', [lead.id]),
    query('SELECT * FROM notes WHERE lead_id = $1 ORDER BY created_at DESC', [lead.id]),
    query('SELECT * FROM appointments WHERE lead_id = $1 ORDER BY appointment_date ASC', [lead.id]),
  ]);

  res.json({
    lead: formatLead(lead),
    tasks,
    outreach: outreach.map((o) => ({ ...o, opened: Boolean(o.opened), replied: Boolean(o.replied) })),
    notes,
    appointments,
  });
});

app.post('/api/leads', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const body = req.body || {};
  if (!body.business_name || !String(body.business_name).trim()) {
    return res.status(400).json({ error: 'Business name is required' });
  }

  const { score, level } = calculateScore(body);
  const leadId = makeId('lead');
  const painPointsJson = JSON.stringify(parsePainPoints(body.pain_points));

  const created = await queryOne(
    `INSERT INTO leads (
      id, user_id, business_name, contact_name, email, phone, website, address, city, state, country,
      lead_source, pipeline_stage, lead_status, opportunity_score, opportunity_level,
      google_ads_running, meta_ads_running, website_quality, service_24_7, online_booking,
      reviews_count, rating, owner_role, owner_confidence, owner_linkedin, pain_points,
      notes, deal_value, social_facebook, social_instagram, social_linkedin, followup_stage
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,
      $12,$13,$14,$15,$16,
      $17,$18,$19,$20,$21,
      $22,$23,$24,$25,$26,$27,
      $28,$29,$30,$31,$32,$33
    ) RETURNING *`,
    [
      leadId, userId, String(body.business_name).trim(), body.contact_name || '', body.email || '',
      body.phone || '', body.website || '', body.address || '', body.city || '', body.state || '',
      body.country || 'US', body.lead_source || 'LinkedIn', body.pipeline_stage || 'New',
      body.lead_status || 'Active', score, level, Boolean(body.google_ads_running),
      Boolean(body.meta_ads_running), body.website_quality || 'Fair', body.service_24_7 || 'No',
      body.online_booking || 'No', body.reviews_count || 0, body.rating || 0,
      body.owner_role || '', body.owner_confidence || '', body.owner_linkedin || '',
      painPointsJson, body.notes || '', body.deal_value || 0,
      body.social_facebook || '', body.social_instagram || '', body.social_linkedin || '',
      body.followup_stage || 0,
    ]
  );

  await query(
    `INSERT INTO activities (id, user_id, lead_id, lead_name, activity_type, title) VALUES ($1, $2, $3, $4, 'created', $5)`,
    [makeId('act'), userId, leadId, body.business_name, `Prospect "${body.business_name}" added`]
  );

  res.status(201).json(formatLead(created));
});

app.post('/api/leads/upsert', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const body = req.body || {};
  if (!body.business_name && !body.email) {
    return res.status(400).json({ error: 'business_name or email is required' });
  }

  let existing: any = null;
  if (body.email) {
    existing = await queryOne(
      'SELECT * FROM leads WHERE user_id = $1 AND LOWER(email) = LOWER($2)',
      [userId, String(body.email).trim()]
    );
  }
  if (!existing && body.business_name) {
    existing = await queryOne(
      'SELECT * FROM leads WHERE user_id = $1 AND LOWER(business_name) = LOWER($2)',
      [userId, String(body.business_name).trim()]
    );
  }

  if (existing) {
    const merged = { ...existing, ...body };
    const { score, level } = calculateScore(merged);
    const painPointsJson = body.pain_points !== undefined
      ? JSON.stringify(parsePainPoints(body.pain_points))
      : existing.pain_points;

    const updated = await queryOne(
      `UPDATE leads SET
        business_name = $1, contact_name = $2, email = $3, phone = $4, website = $5,
        city = $6, state = $7, country = $8, lead_source = $9, pipeline_stage = $10,
        lead_status = $11, opportunity_score = $12, opportunity_level = $13,
        google_ads_running = $14, meta_ads_running = $15, website_quality = $16,
        service_24_7 = $17, online_booking = $18, owner_role = $19,
        owner_confidence = $20, owner_linkedin = $21, pain_points = $22,
        notes = $23, deal_value = $24, social_linkedin = $25, updated_at = NOW()
      WHERE id = $26 AND user_id = $27 RETURNING *`,
      [
        merged.business_name, merged.contact_name || '', merged.email || '', merged.phone || '',
        merged.website || '', merged.city || '', merged.state || '', merged.country || 'US',
        merged.lead_source || 'LinkedIn', merged.pipeline_stage || existing.pipeline_stage,
        merged.lead_status || existing.lead_status, score, level,
        Boolean(merged.google_ads_running), Boolean(merged.meta_ads_running),
        merged.website_quality || 'Fair', merged.service_24_7 || 'No',
        merged.online_booking || 'No', merged.owner_role || '',
        merged.owner_confidence || '', merged.owner_linkedin || '', painPointsJson,
        merged.notes || '', merged.deal_value || 0, merged.social_linkedin || '',
        existing.id, userId,
      ]
    );
    return res.json({ upserted: 'updated', lead: formatLead(updated) });
  }

  const { score, level } = calculateScore(body);
  const leadId = makeId('lead');
  const created = await queryOne(
    `INSERT INTO leads (
      id, user_id, business_name, contact_name, email, phone, website, city, state, country,
      lead_source, pipeline_stage, lead_status, opportunity_score, opportunity_level,
      google_ads_running, meta_ads_running, website_quality, service_24_7, online_booking,
      owner_role, owner_confidence, owner_linkedin, pain_points, notes, deal_value, social_linkedin
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
      $11,$12,$13,$14,$15,
      $16,$17,$18,$19,$20,
      $21,$22,$23,$24,$25,$26,$27
    ) RETURNING *`,
    [
      leadId, userId, String(body.business_name).trim(), body.contact_name || '', body.email || '',
      body.phone || '', body.website || '', body.city || '', body.state || '', body.country || 'US',
      body.lead_source || 'LinkedIn', body.pipeline_stage || 'Researched', body.lead_status || 'Active',
      score, level, Boolean(body.google_ads_running), Boolean(body.meta_ads_running),
      body.website_quality || 'Fair', body.service_24_7 || 'No', body.online_booking || 'No',
      body.owner_role || 'CEO', body.owner_confidence || '', body.owner_linkedin || '',
      JSON.stringify(parsePainPoints(body.pain_points)), body.notes || '',
      body.deal_value || 0, body.social_linkedin || '',
    ]
  );

  await query(
    `INSERT INTO activities (id, user_id, lead_id, lead_name, activity_type, title) VALUES ($1, $2, $3, $4, 'created', $5)`,
    [makeId('act'), userId, leadId, body.business_name, `Researched CEO lead "${body.business_name}" synced`]
  );

  res.status(201).json({ upserted: 'created', lead: formatLead(created) });
});

app.put('/api/leads/:id', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const existing = await queryOne('SELECT * FROM leads WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  if (!existing) return res.status(404).json({ error: 'Lead not found' });

  const merged = { ...existing, ...req.body };
  const { score, level } = calculateScore(merged);
  const painPointsJson = req.body?.pain_points !== undefined
    ? JSON.stringify(parsePainPoints(req.body.pain_points))
    : existing.pain_points;

  const updated = await queryOne(
    `UPDATE leads SET
      business_name = $1, contact_name = $2, email = $3, phone = $4, website = $5,
      city = $6, state = $7, lead_source = $8, pipeline_stage = $9, lead_status = $10,
      opportunity_score = $11, opportunity_level = $12, google_ads_running = $13,
      meta_ads_running = $14, website_quality = $15, service_24_7 = $16,
      online_booking = $17, reviews_count = $18, rating = $19, deal_value = $20,
      notes = $21, last_contact_at = $22, interested_at = $23, followup_stage = $24,
      owner_role = $25, owner_linkedin = $26, pain_points = $27, updated_at = NOW()
    WHERE id = $28 AND user_id = $29 RETURNING *`,
    [
      merged.business_name, merged.contact_name, merged.email, merged.phone, merged.website,
      merged.city, merged.state, merged.lead_source, merged.pipeline_stage, merged.lead_status,
      score, level, Boolean(merged.google_ads_running), Boolean(merged.meta_ads_running),
      merged.website_quality, merged.service_24_7, merged.online_booking,
      merged.reviews_count || 0, merged.rating || 0, merged.deal_value || 0,
      merged.notes || '', merged.last_contact_at || null, merged.interested_at || null,
      merged.followup_stage || 0, merged.owner_role || '', merged.owner_linkedin || '',
      painPointsJson, req.params.id, userId,
    ]
  );

  res.json(formatLead(updated));
});

app.delete('/api/leads/:id', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  await query('DELETE FROM leads WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  res.json({ success: true, message: 'Lead deleted' });
});

app.post('/api/leads/bulk-stage', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { ids, stage } = req.body || {};
  if (!Array.isArray(ids) || !stage) return res.status(400).json({ error: 'ids array and stage required' });
  await query('UPDATE leads SET pipeline_stage = $1, updated_at = NOW() WHERE id = ANY($2::text[]) AND user_id = $3', [stage, ids, userId]);
  res.json({ success: true, count: ids.length });
});

app.post('/api/leads/bulk-delete', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { ids } = req.body || {};
  if (!Array.isArray(ids)) return res.status(400).json({ error: 'ids array required' });
  await query('DELETE FROM leads WHERE id = ANY($1::text[]) AND user_id = $2', [ids, userId]);
  res.json({ success: true, count: ids.length });
});

app.post('/api/leads/import', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { leads: incomingLeads } = req.body || {};
  if (!Array.isArray(incomingLeads)) return res.status(400).json({ error: 'leads array required' });

  const existing = await query<{ business_name: string }>('SELECT business_name FROM leads WHERE user_id = $1', [userId]);
  const existingNames = new Set(existing.map((l) => l.business_name.toLowerCase().trim()));

  let imported = 0;
  let duplicates = 0;

  for (const item of incomingLeads) {
    if (!item.business_name || !String(item.business_name).trim()) continue;
    const cleanName = String(item.business_name).toLowerCase().trim();
    if (existingNames.has(cleanName)) {
      duplicates++;
      continue;
    }
    existingNames.add(cleanName);
    const { score, level } = calculateScore(item);
    await query(
      `INSERT INTO leads (
        id, user_id, business_name, contact_name, email, phone, website, city, state, country,
        lead_source, pipeline_stage, lead_status, opportunity_score, opportunity_level,
        google_ads_running, meta_ads_running, website_quality, service_24_7, online_booking,
        reviews_count, rating, owner_role, owner_linkedin, pain_points, notes, deal_value, followup_stage
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
        $11,$12,$13,$14,$15,
        $16,$17,$18,$19,$20,
        $21,$22,$23,$24,$25,$26,$27,0
      )`,
      [
        makeId('lead'), userId, String(item.business_name).trim(), item.contact_name || '',
        item.email || '', item.phone || '', item.website || '', item.city || '', item.state || '',
        item.country || 'US', item.lead_source || 'LinkedIn', item.pipeline_stage || 'New',
        item.lead_status || 'Active', score, level, Boolean(item.google_ads_running),
        Boolean(item.meta_ads_running), item.website_quality || 'Fair', item.service_24_7 || 'No',
        item.online_booking || 'No', item.reviews_count || 0, item.rating || 0,
        item.owner_role || '', item.owner_linkedin || '',
        JSON.stringify(parsePainPoints(item.pain_points)), item.notes || '', item.deal_value || 0,
      ]
    );
    imported++;
  }

  res.json({ success: true, imported, duplicates });
});

// Outreach
app.get('/api/outreach', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const rows = await query('SELECT * FROM outreach WHERE user_id = $1 ORDER BY sent_at DESC', [userId]);
  res.json(rows.map((o) => ({ ...o, opened: Boolean(o.opened), replied: Boolean(o.replied) })));
});

app.post('/api/outreach', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { leadId, channel, notes, message, subject, painPointAngle, followupDays = 3, outcome = 'Sent' } = req.body || {};
  if (!leadId || !channel) return res.status(400).json({ error: 'leadId and channel are required' });

  const lead = await queryOne('SELECT * FROM leads WHERE id = $1 AND user_id = $2', [leadId, userId]);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });

  const currentTouch = (lead.followup_stage || 0) + 1;
  const now = new Date();
  const nowIso = now.toISOString();
  const nextFollowupIso = followupDays > 0 ? new Date(now.getTime() + followupDays * 86400000).toISOString() : null;
  const outreachId = makeId('outreach');

  const created = await queryOne(
    `INSERT INTO outreach (id, user_id, lead_id, channel, outcome, contact_date, sent_at, subject, pain_point_angle, message, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
    [outreachId, userId, leadId, channel, outcome, nowIso, nowIso, subject || '', painPointAngle || '', message || '', notes || '']
  );

  const nextStage = ['New', 'Ready to Contact', 'Researched'].includes(lead.pipeline_stage)
    ? 'Contacted'
    : lead.pipeline_stage;

  await query(
    `UPDATE leads SET last_contact_at = $1, next_followup_at = $2, followup_stage = $3, pipeline_stage = $4, updated_at = NOW()
     WHERE id = $5 AND user_id = $6`,
    [nowIso, nextFollowupIso, currentTouch, nextStage, leadId, userId]
  );

  if (followupDays > 0 && nextFollowupIso) {
    await query(
      `INSERT INTO tasks (id, user_id, lead_id, lead_name, title, task_type, priority, due_date, status)
       VALUES ($1, $2, $3, $4, $5, 'Follow-up', 'High', $6, 'Pending')`,
      [makeId('task'), userId, leadId, lead.business_name, `Follow-up #${currentTouch}: ${lead.business_name} (${channel})`, nextFollowupIso]
    );
  }

  await query(
    `INSERT INTO activities (id, user_id, lead_id, lead_name, activity_type, title) VALUES ($1, $2, $3, $4, 'outreach_sent', $5)`,
    [makeId('act'), userId, leadId, lead.business_name, `Sent ${channel} touchpoint #${currentTouch} to ${lead.business_name}`]
  );

  res.status(201).json({ ...created, opened: Boolean(created.opened), replied: Boolean(created.replied) });
});

app.patch('/api/outreach/:id/opened', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  await query('UPDATE outreach SET opened = TRUE, opened_at = NOW() WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  res.json({ success: true, message: 'Outreach marked as opened' });
});

app.patch('/api/outreach/:id/replied', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { replyNotes } = req.body || {};
  const item = await queryOne('SELECT * FROM outreach WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  if (!item) return res.status(404).json({ error: 'Outreach not found' });

  await query(
    `UPDATE outreach SET opened = TRUE, replied = TRUE, replied_at = NOW(), outcome = 'Replied', reply_notes = COALESCE($1, reply_notes)
     WHERE id = $2 AND user_id = $3`,
    [replyNotes || null, req.params.id, userId]
  );
  await query(
    `UPDATE leads SET pipeline_stage = 'Replied', next_followup_at = NULL, updated_at = NOW() WHERE id = $1 AND user_id = $2`,
    [item.lead_id, userId]
  );
  await query(
    `UPDATE tasks SET status = 'Completed', completed_at = NOW() WHERE lead_id = $1 AND user_id = $2 AND status = 'Pending' AND task_type = 'Follow-up'`,
    [item.lead_id, userId]
  );

  const lead = await queryOne('SELECT business_name FROM leads WHERE id = $1', [item.lead_id]);
  if (lead) {
    await query(
      `INSERT INTO activities (id, user_id, lead_id, lead_name, activity_type, title) VALUES ($1, $2, $3, $4, 'replied', $5)`,
      [makeId('act'), userId, item.lead_id, lead.business_name, `Reply received from ${lead.business_name}!`]
    );
  }
  res.json({ success: true, message: 'Reply logged' });
});

app.post('/api/outreach/interested', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { leadId } = req.body || {};
  const lead = await queryOne('SELECT * FROM leads WHERE id = $1 AND user_id = $2', [leadId, userId]);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });

  await query(
    `UPDATE leads SET pipeline_stage = 'Interested', interested_at = NOW(), next_followup_at = NULL, updated_at = NOW() WHERE id = $1 AND user_id = $2`,
    [leadId, userId]
  );
  await query(
    `INSERT INTO activities (id, user_id, lead_id, lead_name, activity_type, title) VALUES ($1, $2, $3, $4, 'interested', $5)`,
    [makeId('act'), userId, leadId, lead.business_name, `Lead marked as Interested: ${lead.business_name}`]
  );
  res.json({ success: true, message: 'Lead marked as Interested' });
});

// Tasks
app.get('/api/tasks', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const rows = await query('SELECT * FROM tasks WHERE user_id = $1 ORDER BY due_date ASC', [userId]);
  res.json(rows);
});

app.post('/api/tasks', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { title, lead_id, lead_name, task_type = 'Follow-up', priority = 'Medium', due_date } = req.body || {};
  if (!title || !due_date) return res.status(400).json({ error: 'Title and due_date are required' });

  const created = await queryOne(
    `INSERT INTO tasks (id, user_id, lead_id, lead_name, title, task_type, priority, due_date, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'Pending') RETURNING *`,
    [makeId('task'), userId, lead_id || null, lead_name || null, title, task_type, priority, due_date]
  );
  res.status(201).json(created);
});

app.patch('/api/tasks/:id/toggle', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const task = await queryOne('SELECT * FROM tasks WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  const isCompleted = task.status === 'Completed';
  const updated = await queryOne(
    `UPDATE tasks SET status = $1, completed_at = $2 WHERE id = $3 AND user_id = $4 RETURNING *`,
    [isCompleted ? 'Pending' : 'Completed', isCompleted ? null : new Date().toISOString(), req.params.id, userId]
  );
  res.json(updated);
});

app.delete('/api/tasks/:id', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  await query('DELETE FROM tasks WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  res.json({ success: true });
});

// Notes
app.get('/api/notes', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  res.json(await query('SELECT * FROM notes WHERE user_id = $1 ORDER BY created_at DESC', [userId]));
});

app.post('/api/notes', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { lead_id, content, author_name } = req.body || {};
  if (!lead_id || !content) return res.status(400).json({ error: 'lead_id and content required' });
  const created = await queryOne(
    `INSERT INTO notes (id, user_id, lead_id, content, author_name) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [makeId('note'), userId, lead_id, content, author_name || 'Waseem Abbas']
  );
  res.status(201).json(created);
});

app.delete('/api/notes/:id', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  await query('DELETE FROM notes WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  res.json({ success: true });
});

// Appointments
app.get('/api/appointments', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  res.json(await query('SELECT * FROM appointments WHERE user_id = $1 ORDER BY appointment_date ASC', [userId]));
});

app.post('/api/appointments', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { lead_id, lead_name, appointment_type = 'Discovery Call', appointment_date, notes } = req.body || {};
  if (!lead_id || !appointment_date) return res.status(400).json({ error: 'lead_id and appointment_date required' });

  const created = await queryOne(
    `INSERT INTO appointments (id, user_id, lead_id, lead_name, appointment_type, appointment_date, status, notes)
     VALUES ($1, $2, $3, $4, $5, $6, 'Scheduled', $7) RETURNING *`,
    [makeId('appt'), userId, lead_id, lead_name || '', appointment_type, appointment_date, notes || '']
  );

  await query(`UPDATE leads SET pipeline_stage = 'Call Booked', next_followup_at = NULL, updated_at = NOW() WHERE id = $1 AND user_id = $2`, [lead_id, userId]);
  const lead = await queryOne('SELECT business_name FROM leads WHERE id = $1', [lead_id]);
  await query(
    `INSERT INTO activities (id, user_id, lead_id, lead_name, activity_type, title) VALUES ($1, $2, $3, $4, 'appointment_scheduled', $5)`,
    [makeId('act'), userId, lead_id, lead?.business_name || '', `Booked ${appointment_type} with ${lead?.business_name || ''}`]
  );

  res.status(201).json(created);
});

app.patch('/api/appointments/:id', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { status, notes } = req.body || {};
  const updated = await queryOne(
    `UPDATE appointments SET status = COALESCE($1, status), notes = COALESCE($2, notes) WHERE id = $3 AND user_id = $4 RETURNING *`,
    [status || null, notes || null, req.params.id, userId]
  );
  res.json(updated);
});

app.delete('/api/appointments/:id', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  await query('DELETE FROM appointments WHERE id = $1 AND user_id = $2', [req.params.id, userId]);
  res.json({ success: true });
});

// Settings
app.get('/api/settings', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const [user, profile, custom] = await Promise.all([
    queryOne('SELECT full_name, email, company_name FROM users WHERE id = $1', [userId]),
    queryOne('SELECT * FROM profiles WHERE user_id = $1', [userId]),
    queryOne('SELECT * FROM custom_settings WHERE user_id = $1', [userId]),
  ]);

  res.json({
    profile: {
      userName: user?.full_name || 'Waseem Abbas',
      userEmail: user?.email || 'waseem000094@gmail.com',
      companyName: user?.company_name || 'Waseem Automation Inc.',
      daily_target: profile?.daily_target || 20,
      followup_interval_days: profile?.followup_interval_days || 3,
      monthly_target: profile?.monthly_target || 300,
    },
    settings: {
      stages: custom?.stages_json ? JSON.parse(custom.stages_json) : ['New', 'Researched', 'Ready to Contact', 'Contacted', 'Replied', 'Interested', 'Call Booked', 'Proposal', 'Won', 'Lost'],
      sources: custom?.sources_json ? JSON.parse(custom.sources_json) : ['LinkedIn', 'Google Maps', 'Facebook Ads', 'Referral', 'Manual', 'Inbound', 'Website'],
      taskTypes: custom?.task_types_json ? JSON.parse(custom.task_types_json) : ['Follow-up', 'Call', 'Email', 'Demo', 'Proposal', 'Research', 'Other'],
      channels: custom?.channels_json ? JSON.parse(custom.channels_json) : ['Email', 'Phone', 'WhatsApp', 'SMS', 'LinkedIn', 'Other'],
    },
  });
});

app.put('/api/settings/profile', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { daily_target, followup_interval_days, monthly_target, userName, userEmail, companyName } = req.body || {};

  if (userName || userEmail || companyName) {
    await query(
      `UPDATE users SET full_name = COALESCE($1, full_name), email = COALESCE($2, email), company_name = COALESCE($3, company_name) WHERE id = $4`,
      [userName || null, userEmail || null, companyName || null, userId]
    );
  }
  await query(
    `UPDATE profiles SET daily_target = COALESCE($1, daily_target), followup_interval_days = COALESCE($2, followup_interval_days), monthly_target = COALESCE($3, monthly_target), updated_at = NOW() WHERE user_id = $4`,
    [daily_target ?? null, followup_interval_days ?? null, monthly_target ?? null, userId]
  );
  res.json({ success: true, message: 'Profile updated' });
});

app.put('/api/settings/custom', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const { stages, sources, taskTypes, channels } = req.body || {};
  await query(
    `UPDATE custom_settings SET stages_json = COALESCE($1, stages_json), sources_json = COALESCE($2, sources_json), task_types_json = COALESCE($3, task_types_json), channels_json = COALESCE($4, channels_json), updated_at = NOW() WHERE user_id = $5`,
    [
      stages ? JSON.stringify(stages) : null,
      sources ? JSON.stringify(sources) : null,
      taskTypes ? JSON.stringify(taskTypes) : null,
      channels ? JSON.stringify(channels) : null,
      userId,
    ]
  );
  res.json({ success: true, message: 'Custom settings updated' });
});

// Analytics
app.get('/api/analytics', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  const [leads, outreach, appointments] = await Promise.all([
    query('SELECT * FROM leads WHERE user_id = $1', [userId]),
    query('SELECT * FROM outreach WHERE user_id = $1', [userId]),
    query('SELECT * FROM appointments WHERE user_id = $1', [userId]),
  ]);

  const totalOutreachSent = outreach.length;
  const emailsSent = outreach.filter((o) => o.channel === 'Email').length;
  const emailsOpened = outreach.filter((o) => o.opened).length;
  const totalReplies = outreach.filter((o) => o.replied).length;
  const callsBooked = appointments.length;
  const dealsWon = leads.filter((l) => l.pipeline_stage === 'Won').length;
  const totalWonRevenue = leads.filter((l) => l.pipeline_stage === 'Won').reduce((s, l) => s + (Number(l.deal_value) || 0), 0);

  const openRate = emailsSent > 0 ? Math.round((emailsOpened / emailsSent) * 100) : 0;
  const replyRate = totalOutreachSent > 0 ? Math.round((totalReplies / totalOutreachSent) * 100) : 0;
  const bookingRate = totalReplies > 0 ? Math.round((callsBooked / totalReplies) * 100) : 0;
  const closeRate = callsBooked > 0 ? Math.round((dealsWon / callsBooked) * 100) : 0;

  const channelStats = (['Email', 'Phone', 'WhatsApp', 'SMS', 'LinkedIn'] as const).map((ch) => {
    const sent = outreach.filter((o) => o.channel === ch).length;
    const opened = outreach.filter((o) => o.channel === ch && o.opened).length;
    const replied = outreach.filter((o) => o.channel === ch && o.replied).length;
    return { channel: ch, sent, opened, replied, replyRate: sent > 0 ? Math.round((replied / sent) * 100) : 0 };
  });

  res.json({
    totals: { totalOutreachSent, emailsSent, emailsOpened, totalReplies, callsBooked, dealsWon, totalWonRevenue, replyRate },
    rates: { openRate, replyRate, bookingRate, closeRate },
    channels: channelStats,
  });
});

app.get('/api/analytics/activities', requireDb, authMiddleware as any, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId || 'usr-demo-001';
  res.json(await query('SELECT * FROM activities WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50', [userId]));
});

export default app;
