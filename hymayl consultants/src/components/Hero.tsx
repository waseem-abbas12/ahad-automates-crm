import React from 'react';
import {
  ShieldCheck,
  Award,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Globe2,
  Lock,
  ChevronDown,
} from 'lucide-react';
import { Link } from '../context/RouterContext';
import { AnimatedCounter, Reveal, SpotlightCard, StaggerText } from './MotionPrimitives';

interface HeroProps {
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCalculator }) => {
  return (
    <div className="relative overflow-hidden pt-7 pb-14 md:py-20 bg-[#05070B]">
      {/* Living Ambient Radial Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[850px] h-[460px] bg-red-600/15 blur-[140px] pointer-events-none rounded-full animate-float-orb" />
      <div className="absolute -top-24 right-0 w-[380px] h-[380px] bg-rose-700/15 blur-[130px] pointer-events-none animate-float-orb-delayed" />
      <div className="absolute top-40 left-8 w-[280px] h-[280px] bg-emerald-700/10 blur-[110px] pointer-events-none animate-float-orb" />

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] md:bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Institutional Credibility Badge */}
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/45 border border-red-500/40 text-red-200 text-[10px] sm:text-xs font-bold mb-6 shadow-ruby-subtle backdrop-blur-md max-w-full animate-pulse-ring">
              <Sparkles className="w-3.5 h-3.5 text-red-400 flex-shrink-0 animate-pulse" />
              <span className="truncate">2027 Global Admissions • 7 Countries • Pakistan &amp; Nigeria Desks</span>
              <span className="text-red-500/60 hidden sm:inline">•</span>
              <span className="hidden sm:inline text-emerald-300 font-semibold">Safe 3-Part Payment</span>
            </div>
          </Reveal>

          {/* Master Headline with Word-by-Word Rise */}
          <h1 className="brand-font text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.18] mb-5 sm:mb-6">
            <StaggerText
              text="YOUR 2027 GATEWAY TO"
              baseDelay={40}
            />{' '}
            <StaggerText
              text="GLOBAL STUDY"
              highlightWords={['GLOBAL', 'STUDY']}
              highlightClassName="text-gradient-red animate-gradient-text"
              baseDelay={200}
            />{' '}
            <StaggerText
              text="& FULLY FUNDED"
              baseDelay={310}
            />{' '}
            <StaggerText
              text="SCHOLARSHIPS"
              highlightWords={['SCHOLARSHIPS']}
              highlightClassName="text-gradient-gold animate-gradient-text"
              baseDelay={430}
            />
          </h1>

          {/* Subheading */}
          <Reveal delay={150}>
            <p className="text-xs sm:text-base lg:text-lg text-slate-300 font-normal leading-relaxed mb-8 sm:mb-10 max-w-3xl mx-auto px-1">
              Direct 2027 admissions across <strong className="text-white font-semibold">Italy (DSU + MBBS), China (CSC + Z-Visa), Malaysia, Cyprus, USA, UK &amp; New Zealand</strong>. Start with just <strong className="text-emerald-300 font-semibold">$500 Part 1</strong> — pay <strong className="text-amber-300 font-semibold">$2,000 AFTER Admission &amp; Visa</strong>.
            </p>
          </Reveal>

          {/* High-Impact CTA Row */}
          <Reveal delay={220}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-14">
              <a
                href="#global-countries"
                className="w-full sm:w-auto px-7 sm:px-8 py-4 bg-gradient-to-r from-red-600 via-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold rounded-xl text-xs sm:text-sm shadow-xl shadow-red-900/40 transition-all flex items-center justify-center gap-2.5 hover:shadow-ruby-glow group btn-shimmer"
              >
                <Globe2 className="w-4 h-4 flex-shrink-0" />
                <span>Explore All 7 Countries</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </a>

              <Link
                to="/italy/mbbs"
                className="w-full sm:w-auto px-7 sm:px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold rounded-xl text-xs sm:text-sm shadow-xl shadow-emerald-950/40 transition-all flex items-center justify-center gap-2.5 group btn-shimmer"
              >
                <span className="px-1.5 py-0.5 rounded bg-black/25 text-[10px] font-black">IT</span>
                <span>Italy DSU &amp; MBBS 2027</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button
                type="button"
                onClick={onOpenCalculator}
                className="w-full sm:w-auto px-6 sm:px-7 py-4 bg-[#0B0F17]/90 hover:bg-[#111622] text-slate-200 hover:text-white font-semibold rounded-xl text-xs sm:text-sm border border-white/10 hover:border-red-500/40 transition-all flex items-center justify-center gap-2 shadow-lg btn-shimmer"
              >
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 flex-shrink-0" />
                <span>Free 7-Country Eligibility Check</span>
              </button>
            </div>
          </Reveal>

          {/* Animated Live Counters */}
          <Reveal delay={280}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12 text-center">
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm glass-panel-hover">
                <div className="text-lg sm:text-2xl font-black text-white brand-font">
                  <AnimatedCounter end={7} />
                </div>
                <div className="text-[10px] sm:text-xs text-red-400 font-semibold uppercase tracking-wider">Study Countries Open</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm glass-panel-hover">
                <div className="text-lg sm:text-2xl font-black text-white brand-font">
                  <AnimatedCounter end={99} suffix="%" />
                </div>
                <div className="text-[10px] sm:text-xs text-emerald-400 font-semibold uppercase tracking-wider">Top Visa Success Ratio</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm glass-panel-hover">
                <div className="text-lg sm:text-2xl font-black text-white brand-font">
                  <AnimatedCounter end={2000} suffix="+" />
                </div>
                <div className="text-[10px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider">Students Placed Worldwide</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm glass-panel-hover">
                <div className="text-lg sm:text-2xl font-black text-white brand-font">
                  <AnimatedCounter end={500} prefix="$" />
                </div>
                <div className="text-[10px] sm:text-xs text-amber-400 font-semibold uppercase tracking-wider">Part 1 Safe Start</div>
              </div>
            </div>
          </Reveal>

          {/* Trust Matrix Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 text-left">
            <Reveal delay={100}>
              <SpotlightCard className="h-full p-4 sm:p-5 rounded-2xl bg-[#0B0F17]/95 border border-white/[0.08] hover:border-red-500/45 group" spotlightColor="rgba(220, 38, 38, 0.18)">
                <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-500/30 flex items-center justify-center mb-3 text-red-400 group-hover:scale-110 transition-transform animate-icon-float">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="text-white font-bold text-sm mb-1">3-Part Safe Payment</div>
                <div className="text-xs text-slate-400 leading-relaxed">Pay $500 to start, $1,000 AFTER Admission Letter, and $1,000 ONLY AFTER Visa Approval.</div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={180}>
              <SpotlightCard className="h-full p-4 sm:p-5 rounded-2xl bg-[#0B0F17]/95 border border-white/[0.08] hover:border-emerald-500/45 group" spotlightColor="rgba(16, 185, 129, 0.18)">
                <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center mb-3 text-emerald-400 group-hover:scale-110 transition-transform animate-icon-float">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="text-white font-bold text-sm mb-1">No IELTS Tracks</div>
                <div className="text-xs text-slate-400 leading-relaxed">Italy, China, Malaysia &amp; Cyprus admissions available without IELTS — plus USA, UK &amp; NZ IELTS tracks.</div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={260}>
              <SpotlightCard className="h-full p-4 sm:p-5 rounded-2xl bg-[#0B0F17]/95 border border-white/[0.08] hover:border-amber-500/45 group" spotlightColor="rgba(245, 158, 11, 0.18)">
                <div className="w-10 h-10 rounded-xl bg-amber-950/60 border border-amber-500/30 flex items-center justify-center mb-3 text-amber-400 group-hover:scale-110 transition-transform animate-icon-float">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-white font-bold text-sm mb-1">Pakistan &amp; Nigeria</div>
                <div className="text-xs text-slate-400 leading-relaxed">Dedicated desks for Pakistani (Matric/FSc/PM&amp;DC) and Nigerian (WAEC/NECO/MDCN) scholars.</div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={340}>
              <SpotlightCard className="h-full p-4 sm:p-5 rounded-2xl bg-[#0B0F17]/95 border border-white/[0.08] hover:border-red-500/45 group" spotlightColor="rgba(220, 38, 38, 0.18)">
                <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-500/30 flex items-center justify-center mb-3 text-red-400 group-hover:scale-110 transition-transform animate-icon-float">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-white font-bold text-sm mb-1">Fully Funded Scholarships</div>
                <div className="text-xs text-slate-400 leading-relaxed">Italy DSU (€7,200/yr + Free Tuition) &amp; China CSC (Free Tuition + Hostel + 3,500 RMB/mo).</div>
              </SpotlightCard>
            </Reveal>
          </div>

          {/* Animated Scroll Indicator */}
          <div className="mt-10 flex justify-center">
            <a
              href="#global-countries"
              className="inline-flex flex-col items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <span>Scroll to Explore 7 Countries</span>
              <ChevronDown className="w-4 h-4 text-red-400 animate-bounce-subtle" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
