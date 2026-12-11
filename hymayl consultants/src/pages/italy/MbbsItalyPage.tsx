import React from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { TrackPageShell } from '../../components/TrackPageShell';
import { ITALY_MBBS_2027, SAFE_THREE_PART_PAYMENT_PLAN } from '../../data/destinations';
import { buildWhatsAppHref } from '../../config/contact';
import { Link } from '../../context/RouterContext';
import { Reveal } from '../../components/MotionPrimitives';

export const MbbsItalyPage: React.FC = () => {
  return (
    <TrackPageShell
      country="italy"
      activeSlug="mbbs"
      badge="MBBS in Italy 2027 • 6 Years English Medium • Study Visa Only"
      title="MBBS IN ITALY (2027 INTAKE)"
      accentTitle="FULLY FUNDED + LOW FEES"
      subtitle="Study 6-Year 100% English-medium MBBS at Italy's premier public medical universities. Globally valid in Nigeria (MDCN), Pakistan (PM&DC), UK (GMC), USA (ECFMG) & all Europe — with DSU Scholarship up to €7,200/yr (~₦11,500,000/yr) and Safe 3-Part Installments."
      programForApply="MBBS in Italy 2027 (IMAT + DSU Scholarship)"
    >
      {/* Top 4 Medical Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <Reveal delay={40}>
          <div className="h-full p-5 rounded-2xl bg-[#0B0F17] border border-emerald-500/35 glass-panel-hover">
            <div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider mb-1">Tuition Fees</div>
            <div className="text-lg font-black text-white">€1,500 – €3,000/yr</div>
            <p className="text-xs text-slate-400 mt-1">Can become 100% FREE with DSU Regional Scholarship.</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="h-full p-5 rounded-2xl bg-[#0B0F17] border border-emerald-500/35 glass-panel-hover">
            <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-1">DSU Stipend &amp; Hostel</div>
            <div className="text-lg font-black text-white">Up to €7,200/yr</div>
            <p className="text-xs text-slate-400 mt-1">Approx. ₦11,500,000/yr + FREE / subsidized hostel &amp; meals.</p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="h-full p-5 rounded-2xl bg-[#0B0F17] border border-white/10 glass-panel-hover">
            <div className="text-[11px] font-bold text-sky-400 uppercase tracking-wider mb-1">IMAT Exam &amp; Seats</div>
            <div className="text-lg font-black text-white">September 2027</div>
            <p className="text-xs text-slate-400 mt-1">Applications open April 2027 • 30–50 international seats/univ.</p>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <div className="h-full p-5 rounded-2xl bg-[#0B0F17] border border-white/10 glass-panel-hover">
            <div className="text-[11px] font-bold text-red-400 uppercase tracking-wider mb-1">Consultancy Plan</div>
            <div className="text-lg font-black text-white">{ITALY_MBBS_2027.consultancyFee}</div>
            <p className="text-xs text-slate-400 mt-1">Pay in Safe 3-Part Installments • Zero Hidden Charges.</p>
          </div>
        </Reveal>
      </div>

      {/* Top 6 Medical Universities */}
      <Reveal>
        <div className="mb-12">
          <h2 className="brand-font text-2xl sm:text-3xl font-extrabold text-white mb-2">
            TOP 6 PUBLIC MEDICAL UNIVERSITIES IN ITALY
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Degrees are globally recognized by MDCN (Nigeria), PM&amp;DC (Pakistan), UK (GMC), USA (ECFMG), and across Europe.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ITALY_MBBS_2027.universities.map((u, idx) => (
              <div
                key={u.name}
                className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10 hover:border-emerald-500/40 transition-all glass-panel-hover flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-950/70 border border-emerald-500/40 flex items-center justify-center text-emerald-300 font-black brand-font flex-shrink-0">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{u.name}</h3>
                  <div className="text-[11px] text-emerald-300 font-semibold mt-0.5">{u.tag}</div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-emerald-400" /> {u.city}, Italy
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Eligibility + Documents + Dates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        <Reveal delay={60}>
          <div className="h-full p-6 sm:p-7 rounded-3xl bg-[#0B0F17] border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Stethoscope className="w-4 h-4" />
              <span>Eligibility (Nigerian WAEC/NECO &amp; International)</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-200">
              {ITALY_MBBS_2027.eligibility.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="p-3.5 rounded-xl bg-emerald-950/35 border border-emerald-500/30 text-xs text-emerald-200 flex items-start gap-2">
              <Award className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>
                <strong>20 hrs/week Part-Time Work Allowed</strong> during study + high-salary clinical career pathways across Europe after MBBS.
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="h-full p-6 sm:p-7 rounded-3xl bg-[#0B0F17] border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <FileText className="w-4 h-4" />
              <span>Required Documents &amp; 2027 Timeline</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-200">
              {ITALY_MBBS_2027.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-white/[0.08] grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#111622] border border-white/10">
                <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-emerald-400" /> Application Start
                </div>
                <div className="font-bold text-white mt-0.5">{ITALY_MBBS_2027.applicationStart}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#111622] border border-white/10">
                <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" /> IMAT Exam Fee
                </div>
                <div className="font-bold text-white mt-0.5">{ITALY_MBBS_2027.imatExamFee}</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Safe 3-Part Payment Plan */}
      <Reveal>
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-[#0B0F17] to-[#111622] border border-emerald-500/35">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-1">
                <Lock className="w-4 h-4" />
                <span>Safe 3-Part Installment Plan ($2,500 Total)</span>
              </div>
              <h3 className="brand-font text-xl sm:text-2xl font-extrabold text-white">
                ONLY $500 TO START — PAY $2,000 AFTER ADMISSION &amp; VISA
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppHref('MBBS ITALY — Assalam-o-Alaikum Humayl Team, please check my WAEC/FSc eligibility for MBBS in Italy 2027 ($2,500 3-Part Plan).')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 btn-shimmer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send &quot;MBBS ITALY&quot; on WhatsApp</span>
              </a>
              <Link
                to="/apply"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white text-xs font-bold flex items-center gap-1.5 btn-shimmer"
              >
                <span>Apply Online</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SAFE_THREE_PART_PAYMENT_PLAN.map((p) => (
              <div key={p.part} className="p-4 rounded-2xl bg-[#070A10]/90 border border-white/10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-emerald-300">{p.part} ({p.timing})</span>
                  <span className="text-lg font-black text-white brand-font">{p.amount}</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{p.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </TrackPageShell>
  );
};
