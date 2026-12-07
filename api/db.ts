import { Pool } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';

let _pool: Pool | null = null;
let _schemaReady: Promise<void> | null = null;

export function hasDatabaseUrl(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL
  );
}

export function getPool(): Pool {
  if (!_pool) {
    const connectionString =
      process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.NEON_DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not configured');
    }
    _pool = new Pool({ connectionString });
  }
  return _pool;
}

export async function query<T = any>(text: string, params: any[] = []): Promise<T[]> {
  const pool = getPool();
  const result = await pool.query(text, params);
  return result.rows as T[];
}

export async function queryOne<T = any>(text: string, params: any[] = []): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}

export async function ensureSchema(): Promise<void> {
  if (!hasDatabaseUrl()) {
    throw new Error('DATABASE_URL is not configured');
  }
  if (!_schemaReady) {
    _schemaReady = (async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          full_name TEXT NOT NULL,
          company_name TEXT DEFAULT '',
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS profiles (
          user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
          daily_target INTEGER DEFAULT 20,
          followup_interval_days INTEGER DEFAULT 3,
          monthly_target INTEGER DEFAULT 300,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS custom_settings (
          user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
          stages_json TEXT NOT NULL,
          sources_json TEXT NOT NULL,
          task_types_json TEXT NOT NULL,
          channels_json TEXT NOT NULL,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS leads (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          business_name TEXT NOT NULL,
          contact_name TEXT DEFAULT '',
          email TEXT DEFAULT '',
          phone TEXT DEFAULT '',
          website TEXT DEFAULT '',
          address TEXT DEFAULT '',
          city TEXT DEFAULT '',
          state TEXT DEFAULT '',
          country TEXT DEFAULT 'US',
          lead_source TEXT DEFAULT 'LinkedIn',
          pipeline_stage TEXT DEFAULT 'New',
          lead_status TEXT DEFAULT 'Active',
          opportunity_score INTEGER DEFAULT 30,
          opportunity_level TEXT DEFAULT 'Medium',
          google_ads_running BOOLEAN DEFAULT FALSE,
          meta_ads_running BOOLEAN DEFAULT FALSE,
          website_quality TEXT DEFAULT 'Fair',
          service_24_7 TEXT DEFAULT 'No',
          online_booking TEXT DEFAULT 'No',
          reviews_count INTEGER DEFAULT 0,
          rating DOUBLE PRECISION DEFAULT 0.0,
          owner_role TEXT DEFAULT '',
          owner_confidence TEXT DEFAULT '',
          owner_linkedin TEXT DEFAULT '',
          pain_points TEXT DEFAULT '[]',
          notes TEXT DEFAULT '',
          deal_value DOUBLE PRECISION DEFAULT 0.0,
          social_facebook TEXT DEFAULT '',
          social_instagram TEXT DEFAULT '',
          social_linkedin TEXT DEFAULT '',
          social_twitter TEXT DEFAULT '',
          followup_stage INTEGER DEFAULT 0,
          last_contact_at TIMESTAMPTZ,
          next_followup_at TIMESTAMPTZ,
          interested_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS tasks (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          lead_id TEXT REFERENCES leads(id) ON DELETE SET NULL,
          lead_name TEXT DEFAULT '',
          title TEXT NOT NULL,
          task_type TEXT DEFAULT 'Follow-up',
          priority TEXT DEFAULT 'Medium',
          due_date TIMESTAMPTZ NOT NULL,
          status TEXT DEFAULT 'Pending',
          completed_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS outreach (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          lead_id TEXT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
          channel TEXT NOT NULL,
          outcome TEXT DEFAULT 'Sent',
          contact_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          subject TEXT DEFAULT '',
          pain_point_angle TEXT DEFAULT '',
          message TEXT DEFAULT '',
          notes TEXT DEFAULT '',
          opened BOOLEAN DEFAULT FALSE,
          opened_at TIMESTAMPTZ,
          replied BOOLEAN DEFAULT FALSE,
          replied_at TIMESTAMPTZ,
          reply_notes TEXT DEFAULT '',
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS notes (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          lead_id TEXT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
          content TEXT NOT NULL,
          author_name TEXT DEFAULT 'Waseem Abbas',
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS appointments (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          lead_id TEXT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
          lead_name TEXT DEFAULT '',
          appointment_type TEXT DEFAULT 'Discovery Call',
          appointment_date TIMESTAMPTZ NOT NULL,
          status TEXT DEFAULT 'Scheduled',
          notes TEXT DEFAULT '',
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS activities (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          lead_id TEXT REFERENCES leads(id) ON DELETE CASCADE,
          lead_name TEXT NOT NULL,
          activity_type TEXT NOT NULL,
          title TEXT NOT NULL,
          details JSONB,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      const existing = await queryOne<{ id: string }>(
        'SELECT id FROM users WHERE id = $1',
        ['usr-demo-001']
      );

      if (!existing) {
        const hash = bcrypt.hashSync('password123', 10);
        await pool.query(
          `INSERT INTO users (id, email, password_hash, full_name, company_name)
           VALUES ($1, $2, $3, $4, $5) ON CONFLICT (id) DO NOTHING`,
          ['usr-demo-001', 'waseem000094@gmail.com', hash, 'Waseem Abbas', 'Waseem Automation Inc.']
        );
        await pool.query(
          `INSERT INTO profiles (user_id, daily_target, followup_interval_days, monthly_target)
           VALUES ($1, 20, 3, 300) ON CONFLICT (user_id) DO NOTHING`,
          ['usr-demo-001']
        );
        await pool.query(
          `INSERT INTO custom_settings (user_id, stages_json, sources_json, task_types_json, channels_json)
           VALUES ($1, $2, $3, $4, $5) ON CONFLICT (user_id) DO NOTHING`,
          [
            'usr-demo-001',
            JSON.stringify(['New', 'Researched', 'Ready to Contact', 'Contacted', 'Replied', 'Interested', 'Call Booked', 'Proposal', 'Won', 'Lost']),
            JSON.stringify(['LinkedIn', 'Google Maps', 'Facebook Ads', 'Referral', 'Manual', 'Inbound', 'Website']),
            JSON.stringify(['Follow-up', 'Call', 'Email', 'Demo', 'Proposal', 'Research', 'Other']),
            JSON.stringify(['Email', 'Phone', 'WhatsApp', 'SMS', 'LinkedIn', 'Other']),
          ]
        );
      }
    })().catch((err) => {
      _schemaReady = null;
      throw err;
    });
  }
  await _schemaReady;
}
