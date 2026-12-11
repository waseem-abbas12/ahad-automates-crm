import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Globe2,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { GLOBAL_DESTINATIONS, ITALY_MBBS_2027, type GlobalDestination } from '../data/destinations';
import { buildWhatsAppHref } from '../config/contact';
import { Link, useRouter } from '../context/RouterContext';
import { Reveal, SpotlightCard } from './MotionPrimitives';

type FilterTag = 'ALL' | 'NO_IELTS' | 'FUNDED' | 'FASTEST' | 'WORK_PR' | 'NIGERIA_FRIENDLY';

const FILTERS: { id: FilterTag; label: string }[] = [
  { id: 'ALL', label: 'All 7 Countries' },
  { id: 'NO_IELTS', label: 'No IELTS Compulsory' },
  { id: 'FUNDED', label: 'Fully Funded + Stipend' },
  { id: 'FASTEST', label: 'Fastest (3–4 Weeks)' },
  { id: 'WORK_PR', label: 'Post-Study Work / PR' },
  { id: 'NIGERIA_FRIENDLY', label: 'Nigerian (WAEC / ₦) Friendly' },
];

const ACCENT_MAP: Record<GlobalDestination['accentColor'], { ring: string; badge: string; dot: string }> = {
  emerald: {
    ring: 'border-emerald-500/50 shadow-emerald-950/30',
    badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
    dot: 'bg-emerald-500',
  },
  red: {
    ring: 'border-red-500/50 shadow-red-950/30',
    badge: 'bg-red-950/80 text-red-300 border-red-500/40',
    dot: 'bg-red-500',
  },
  amber: {
    ring: 'border-amber-500/50 shadow-amber-950/30',
    badge: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
    dot: 'bg-amber-500',
  },
  sky: {
    ring: 'border-sky-500/50 shadow-sky-950/30',
    badge: 'bg-sky-950/80 text-sky-300 border-sky-500/40',
    dot: 'bg-sky-500',
  },
  violet: {
    ring: 'border-violet-500/50 shadow-violet-950/30',
    badge: 'bg-violet-950/80 text-violet-300 border-violet-500/40',
    dot: 'bg-violet-500',
  },
  rose: {
    ring: 'border-rose-500/50 shadow-rose-950/30',
    badge: 'bg-rose-950/80 text-rose-300 border-rose-500/40',
    dot: 'bg-rose-500',
  },
  teal: {
    ring: 'border-teal-500/50 shadow-teal-950/30',
    badge: 'bg-teal-950/80 text-teal-300 border-teal-500/40',
    dot: 'bg-teal-500',
  },
};

export const GlobalDestinationsSection: React.FC = () => {
  const { navigate, setApplyPrefill } = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterTag>('ALL');
  const [selectedId, setSelectedId] = useState<GlobalDestination['id']>('italy');
  const [showNigerianView, setShowNigerianView] = useState(false);

  const filtered = GLOBAL_DESTINATIONS.filter((d) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'NO_IELTS') return !d.ieltsRequired;
    if (activeFilter === 'FUNDED') return d.id === 'italy' || d.id === 'china';
    if (activeFilter === 'FASTEST') return d.id === 'malaysia' || d.id === 'china' || d.id === 'cyprus';
    if (activeFilter === 'WORK_PR') return d.id === 'uk' || d.id === 'new-zealand' || d.id === 'usa' || d.id === 'italy';
    if (activeFilter === 'NIGERIA_FRIENDLY') return d.id === 'italy' || d.id === 'china' || d.id === 'malaysia' || d.id === 'cyprus';
    return true;
  });

  const activeCountry =
    GLOBAL_DESTINATIONS.find((d) => d.id === selectedId) || filtered[0] || GLOBAL_DESTINATIONS[0];
  const activeStyle = ACCENT_MAP[activeCountry.accentColor];

  const handleQuickApply = (dest: GlobalDestination) => {
    setApplyPrefill({
      country: dest.id === 'china' ? 'china' : 'italy',
      programTitle: `${dest.name} (${dest.consultancyFee})`,
    });
    navigate('/apply');
  };

  return (
    <section id="global-countries" className="py-16 sm:py-24 bg-[#05070B] border-b border-white/[0.08] relative overflow-hidden">
      <div className="absolute -top-24 right-0 w-[450px] h-[450px] bg-red-600/10 blur-[140px] pointer-events-none animate-float-orb" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-600/10 blur-[140px] pointer-events-none animate-float-orb-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/50 border border-red-500/35 text-red-300 text-xs font-bold mb-3 shadow-ruby-subtle">
                <Globe2 className="w-3.5 h-3.5 text-red-400" />
                <span>7 Global Study Destinations • 2027 Intakes Open</span>
              </div>
              <h2 className="brand-font text-2xl sm:text-4xl font-extrabold text-white mb-2">
                CHOOSE YOUR STUDY COUNTRY: <span className="text-gradient-red">7 TOP DESTINATIONS</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                From <strong className="text-white">Fully Funded China &amp; Italy DSU Scholarships</strong> to{' '}
                <strong className="text-white">Fast-Track Malaysia, Cyprus, USA, UK &amp; New Zealand</strong> — tailored for both{' '}
                <strong className="text-emerald-300">Pakistani (Matric/Inter)</strong> and{' '}
                <strong className="text-amber-300">Nigerian (WAEC/NECO/HND)</strong> applicants.
              </p>
            </div>

            {/* Applicant Mode Switcher: Pakistan vs Nigerian/Intl */}
            <div className="inline-flex p-1 rounded-xl bg-[#0B0F17] border border-white/10 self-start">
              <button
                type="button"
                onClick={() => setShowNigerianView(false)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  !showNigerianView
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Pakistan / Global View
              </button>
              <button
                type="button"
                onClick={() => setShowNigerianView(true)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  showNigerianView
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Nigerian (WAEC / ₦) View
              </button>
            </div>
          </div>
        </Reveal>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                activeFilter === f.id
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-400 shadow-lg shadow-red-900/40 scale-[1.02]'
                  : 'bg-[#0B0F17] text-slate-300 border-white/10 hover:border-red-500/40 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* 7 Country Comparison Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {filtered.map((dest, idx) => {
            const style = ACCENT_MAP[dest.accentColor];
            const isSelected = activeCountry.id === dest.id;
            return (
              <Reveal key={dest.id} delay={idx * 60}>
                <button
                  type="button"
                  onClick={() => setSelectedId(dest.id)}
                  className={`w-full h-full text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between group spotlight-card ${
                    isSelected
                      ? `bg-[#111622] ${style.ring} shadow-2xl ring-1 ring-white/15`
                      : 'bg-[#0B0F17] border-white/10 hover:bg-[#111622]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-lg bg-black/50 border border-white/10 text-xs font-black text-white brand-font">
                        {dest.code}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${style.badge}`}>
                        {dest.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-white group-hover:text-red-300 transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {dest.tagline}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/[0.06] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Consultancy:</span>
                      <span className="font-black text-white">{dest.consultancyFee.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Processing:</span>
                      <span className="text-emerald-400 font-bold">{dest.processingTime}</span>
                    </div>
                    <div className="text-[10px] text-slate-300 pt-1 flex items-center justify-between">
                      <span>{dest.highlightsShort}</span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'text-red-400 translate-x-0.5' : 'text-slate-500 group-hover:translate-x-1'}`} />
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}

          {/* Special 8th Quick Card: MBBS in Italy 2027 */}
          <Reveal delay={filtered.length * 60}>
            <Link
              to="/italy/mbbs"
              className="w-full h-full text-left p-5 rounded-2xl bg-gradient-to-br from-emerald-950/70 via-[#0B0F17] to-[#111622] border border-emerald-500/40 hover:border-emerald-400 transition-all duration-300 flex flex-col justify-between group glass-panel-hover"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                    <Stethoscope className="w-4 h-4" />
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-400/40">
                    IMAT Sept 2027
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-white group-hover:text-emerald-300 transition-colors">
                  MBBS in Italy
                </h3>
                <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                  6 Yrs English Medium • Top 6 Italian Medical Universities • DSU €7,200/yr (~₦11.5M/yr)
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-bold text-emerald-300">
                <span>$2,500 (3-Part Plan)</span>
                <span className="inline-flex items-center gap-1">
                  Open MBBS Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Active Selected Country Deep Spotlight */}
        <Reveal direction="scale">
          <SpotlightCard
            spotlightColor={activeCountry.accentColor === 'emerald' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(220, 38, 38, 0.14)'}
            className={`p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border ${activeStyle.ring} shadow-2xl transition-all duration-500`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-white/[0.08]">
              <div>
                <div className="flex items-center gap-2.5 flex-wrap mb-2">
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-black text-white brand-font">
                    {activeCountry.code}
                  </span>
                  <h3 className="brand-font text-2xl sm:text-3xl font-extrabold text-white">
                    STUDY IN {activeCountry.name.toUpperCase()}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${activeStyle.badge}`}>
                    {activeCountry.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">{activeCountry.bestFor}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="px-4 py-2.5 rounded-xl bg-[#111622] border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Consultancy Charges</div>
                  <div className="text-sm sm:text-base font-black text-white">{activeCountry.consultancyFee}</div>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-[#111622] border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-400" /> Processing
                  </div>
                  <div className="text-sm sm:text-base font-black text-emerald-400">{activeCountry.processingTime}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-6">
              {/* Eligibility */}
              <div className="p-5 rounded-2xl bg-[#111622]/90 border border-white/[0.06] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400">
                  <GraduationCap className="w-4 h-4" />
                  <span>Eligibility Criteria</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-200">
                  {activeCountry.eligibilityBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {showNigerianView && activeCountry.nigerianEligibility && (
                    <li className="pt-2 border-t border-white/10 text-amber-300 font-semibold space-y-1.5">
                      {activeCountry.nigerianEligibility.map((ng) => (
                        <div key={ng} className="flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                          <span>{ng}</span>
                        </div>
                      ))}
                    </li>
                  )}
                </ul>
                <div className="pt-2 border-t border-white/[0.06] text-[11px] text-slate-400 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Age: <strong className="text-white">{activeCountry.ageRange}</strong></span>
                  <span>Gap: <strong className="text-white">{activeCountry.gapPolicy}</strong></span>
                  <span>IELTS: <strong className={activeCountry.ieltsRequired ? 'text-amber-300' : 'text-emerald-400'}>{activeCountry.ieltsSummary}</strong></span>
                </div>
              </div>

              {/* Documents Required */}
              <div className="p-5 rounded-2xl bg-[#111622]/90 border border-white/[0.06] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <FileText className="w-4 h-4" />
                  <span>Documents Required</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-200">
                  {activeCountry.requirements.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
                {showNigerianView && activeCountry.id === 'italy' && (
                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-[11px] text-emerald-200">
                    <strong>Nigerian Popular Courses:</strong> BS (CS/AI, Business, Engineering, Nursing/Public Health) &amp; MS (MBA, Data Science, Engineering Mgmt, Public Health).
                  </div>
                )}
              </div>

              {/* Benefits + Actions */}
              <div className="p-5 rounded-2xl bg-[#111622]/90 border border-white/[0.06] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                    <Sparkles className="w-4 h-4" />
                    <span>Key Benefits &amp; Visa Perks</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-200">
                    {activeCountry.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <a
                    href={buildWhatsAppHref(
                      `${activeCountry.whatsappKeyword} — Assalam-o-Alaikum Humayl Consultants, I want free eligibility check and details for ${activeCountry.name} (${activeCountry.consultancyFee}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition-all btn-shimmer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send &quot;{activeCountry.whatsappKeyword}&quot;</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleQuickApply(activeCountry)}
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-red-900/40 transition-all btn-shimmer"
                  >
                    <span>Apply Online</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {activeCountry.routePath && (
                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <Link to={activeCountry.routePath} className="text-slate-300 hover:text-white underline">
                      Open Full {activeCountry.name} Portal →
                    </Link>
                    {activeCountry.id === 'italy' && (
                      <Link to="/italy/mbbs" className="text-emerald-400 hover:text-emerald-300 font-bold">
                        {ITALY_MBBS_2027.title} →
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};
