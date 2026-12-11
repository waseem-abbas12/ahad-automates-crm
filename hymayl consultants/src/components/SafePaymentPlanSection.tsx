import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { ITALY_MBBS_2027, SAFE_THREE_PART_PAYMENT_PLAN } from '../data/destinations';
import { buildWhatsAppHref } from '../config/contact';
import { Link } from '../context/RouterContext';
import { Reveal, SpotlightCard } from './MotionPrimitives';

export const SafePaymentPlanSection: React.FC = () => {
  return (
    <section id="payment-plan" className="py-16 sm:py-24 bg-[#070A10] border-b border-white/[0.08] relative overflow-hidden">
      <div className="absolute top-10 left-1/3 w-[520px] h-[320px] bg-emerald-600/10 blur-[140px] pointer-events-none animate-float-orb" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold mb-3">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Result-Backed Safe Installment Model</span>
            </div>
            <h2 className="brand-font text-2xl sm:text-4xl font-extrabold text-white mb-3">
              PAY ONLY AFTER YOU SEE YOUR <span className="text-gradient-gold">RESULTS</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We don’t demand full money upfront. Under our{' '}
              <strong className="text-white">Safe 3-Part Payment Plan ($2,500 Plan)</strong>,{' '}
              <strong className="text-emerald-400">$2,000 out of $2,500 is paid ONLY AFTER</strong>{' '}
              you see your Admission Letter, Scholarship Letter, and Approved Visa. Country study packages start from just{' '}
              <strong className="text-amber-300">$1,000 – $1,500</strong>.
            </p>
          </div>
        </Reveal>

        {/* 3 Milestone Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {SAFE_THREE_PART_PAYMENT_PLAN.map((step, index) => {
            const borderCls =
              step.badgeColor === 'amber'
                ? 'border-amber-500/40 hover:border-amber-400'
                : step.badgeColor === 'emerald'
                  ? 'border-emerald-500/40 hover:border-emerald-400'
                  : 'border-sky-500/40 hover:border-sky-400';

            const pillCls =
              step.badgeColor === 'amber'
                ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                : step.badgeColor === 'emerald'
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                  : 'bg-sky-950/80 text-sky-300 border-sky-500/40';

            const spotlightTint =
              step.badgeColor === 'amber'
                ? 'rgba(245, 158, 11, 0.16)'
                : step.badgeColor === 'emerald'
                  ? 'rgba(16, 185, 129, 0.16)'
                  : 'rgba(56, 189, 248, 0.16)';

            return (
              <Reveal key={step.part} delay={index * 110}>
                <SpotlightCard spotlightColor={spotlightTint} className={`h-full p-6 sm:p-7 rounded-3xl bg-[#0B0F17] border ${borderCls} transition-all duration-300 flex flex-col justify-between`}>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${pillCls}`}>
                        {step.part} • {step.timing}
                      </span>
                      <span className="text-2xl sm:text-3xl font-black text-white brand-font">
                        {step.amount}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-5">{step.summary}</p>
                    <ul className="space-y-2.5 text-xs text-slate-200 border-t border-white/[0.06] pt-4">
                      {step.guarantees.map((g) => (
                        <li key={g} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Highlight Banner + MBBS Italy 2027 Spotlight */}
        <Reveal direction="scale">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Trust & Part 1 Start CTA */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-red-950/50 via-[#0B0F17] to-[#111622] border border-red-500/35 flex flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-300 mb-2">
                  <ShieldCheck className="w-4 h-4 text-red-400" />
                  <span>Zero-Risk Promise for September 2027 Intake</span>
                </div>
                <h3 className="brand-font text-xl sm:text-2xl font-extrabold text-white mb-2">
                  ONLY $500 TO START TODAY — RESERVE YOUR 2027 SEAT
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  We want to show you your official Admission Letter with your name on it first, then collect Part 2. Ready to launch your 3 university + scholarship applications today?
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppHref('Assalam-o-Alaikum Humayl Consultants, I am ready to start with Part 1 ($500) for September 2027. Please share payment details and required documents.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 btn-shimmer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start Part 1 ($500) on WhatsApp</span>
                </a>
                <Link
                  to="/apply"
                  className="py-3.5 px-5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-red-900/40 btn-shimmer"
                >
                  <span>Apply Online</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* MBBS in Italy 2027 Spotlight */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/50 via-[#0B0F17] to-[#111622] border border-emerald-500/35 flex flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-2">
                  <Stethoscope className="w-4 h-4 text-emerald-400" />
                  <span>2027 Medical Spotlight • Nigeria (WAEC/MDCN) &amp; International</span>
                </div>
                <h3 className="brand-font text-xl sm:text-2xl font-extrabold text-white mb-2">
                  {ITALY_MBBS_2027.title.toUpperCase()}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                  {ITALY_MBBS_2027.subtitle}. Top 6 public medical schools (Milan, Sapienza Rome, Bologna, Turin, Pavia, Naples) with DSU Stipend up to <strong className="text-emerald-300">€7,200/yr (~₦11,500,000/yr)</strong>.
                </p>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-950/70 border border-emerald-500/30 text-emerald-200 font-semibold">
                    IMAT: {ITALY_MBBS_2027.imatExamDate}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200 font-semibold">
                    Applications: {ITALY_MBBS_2027.applicationStart}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-950/60 border border-amber-500/30 text-amber-200 font-semibold">
                    30–50 Intl Seats / Univ
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/italy/mbbs"
                  className="flex-1 py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 btn-shimmer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Explore MBBS in Italy 2027</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppHref('MBBS ITALY — Assalam-o-Alaikum Humayl Team, I want free eligibility check for MBBS in Italy 2027 (IMAT + DSU Scholarship).')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 rounded-xl bg-[#111622] hover:bg-[#161D2C] border border-emerald-500/35 text-emerald-300 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                >
                  <span>Send &quot;MBBS ITALY&quot;</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
