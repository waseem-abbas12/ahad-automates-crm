import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  Microscope,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { type CountryId, Link, useRouter } from '../context/RouterContext';
import { COUNTRIES, getPathwaysByCountry, type PathwayDetail } from '../data/pathways';
import { Reveal } from './MotionPrimitives';

const getPathwayIcon = (slug: string) => {
  switch (slug) {
    case 'language-course':
      return BookOpen;
    case 'bs-mbbs':
      return Stethoscope;
    case 'bs':
      return GraduationCap;
    case 'ms':
      return Award;
    case 'phd':
      return Microscope;
    case 'work-permit-z-visa':
      return Briefcase;
    default:
      return Sparkles;
  }
};

const getBadgeClasses = (color: PathwayDetail['badgeColor']) => {
  switch (color) {
    case 'amber':
      return 'bg-amber-950/70 text-amber-300 border-amber-500/40';
    case 'emerald':
      return 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40';
    case 'sky':
      return 'bg-sky-950/70 text-sky-300 border-sky-500/40';
    case 'red':
    default:
      return 'bg-red-950/70 text-red-300 border-red-500/40';
  }
};

export const DestinationHub: React.FC = () => {
  const { selectedCountry, setSelectedCountry, navigate } = useRouter();
  const countryConfig = COUNTRIES[selectedCountry];
  const pathways = getPathwaysByCountry(selectedCountry);

  const handleSelectCountry = (country: CountryId) => {
    setSelectedCountry(country);
  };

  return (
    <section id="destinations" className="py-14 sm:py-20 bg-[#070A10] border-y border-white/[0.08] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-600/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/50 border border-red-500/30 text-red-300 text-[11px] sm:text-xs font-bold mb-3 shadow-ruby-subtle">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>2027 International Admissions & Consultancy</span>
          </div>
          <h2 className="brand-font text-2xl sm:text-4xl font-extrabold text-white mb-2 sm:mb-3">
            SELECT YOUR DESTINATION: CHINA OR ITALY
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            Click <strong className="text-white">China</strong> or <strong className="text-white">Italy</strong> below to view dedicated 2027 programs, scholarship targets, and full degree details.
          </p>
        </div>
        </Reveal>

        {/* Country Selector Toggle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mb-10">
          {/* CHINA CARD */}
          <button
            type="button"
            onClick={() => handleSelectCountry('china')}
            aria-pressed={selectedCountry === 'china'}
            className={`text-left p-5 sm:p-6 rounded-2xl sm:rounded-3xl border transition-all duration-300 flex items-center justify-between gap-4 group ${
              selectedCountry === 'china'
                ? 'bg-gradient-to-br from-red-950/80 via-[#111622] to-[#0B0F17] border-red-500 shadow-xl shadow-red-950/40 ring-1 ring-red-500/40'
                : 'bg-[#0B0F17] border-white/10 hover:border-red-500/40 hover:bg-[#111622]'
            }`}
          >
            <div className="flex items-center gap-4 min-w-0">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg brand-font flex-shrink-0 border transition-transform group-hover:scale-105 ${
                  selectedCountry === 'china'
                    ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-900/50'
                    : 'bg-red-950/50 text-red-300 border-red-500/30'
                }`}
              >
                CN
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="brand-font text-xl sm:text-2xl font-black text-white">CHINA</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-500/40">
                    5 Pathways • 2027
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Language Course, BS / MBBS, MS, PhD & Z-Visa Work Permit
                </p>
              </div>
            </div>
            <ArrowRight
              className={`w-5 h-5 flex-shrink-0 transition-transform ${
                selectedCountry === 'china'
                  ? 'text-red-400 translate-x-0.5'
                  : 'text-slate-500 group-hover:text-red-400 group-hover:translate-x-1'
              }`}
            />
          </button>

          {/* ITALY CARD */}
          <button
            type="button"
            onClick={() => handleSelectCountry('italy')}
            aria-pressed={selectedCountry === 'italy'}
            className={`text-left p-5 sm:p-6 rounded-2xl sm:rounded-3xl border transition-all duration-300 flex items-center justify-between gap-4 group ${
              selectedCountry === 'italy'
                ? 'bg-gradient-to-br from-emerald-950/80 via-[#111622] to-[#0B0F17] border-emerald-500 shadow-xl shadow-emerald-950/40 ring-1 ring-emerald-500/40'
                : 'bg-[#0B0F17] border-white/10 hover:border-emerald-500/40 hover:bg-[#111622]'
            }`}
          >
            <div className="flex items-center gap-4 min-w-0">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg brand-font flex-shrink-0 border transition-transform group-hover:scale-105 ${
                  selectedCountry === 'italy'
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-900/50'
                    : 'bg-emerald-950/50 text-emerald-300 border-emerald-500/30'
                }`}
              >
                IT
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="brand-font text-xl sm:text-2xl font-black text-white">ITALY</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                    Study Visa Only • 2027
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Scholarships Target (DSU, MAECI, IYT) • BS, MS & PhD Study Visa
                </p>
              </div>
            </div>
            <ArrowRight
              className={`w-5 h-5 flex-shrink-0 transition-transform ${
                selectedCountry === 'italy'
                  ? 'text-emerald-400 translate-x-0.5'
                  : 'text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Active Country Panel */}
        <Reveal direction="scale">
        <div className="rounded-3xl bg-[#0B0F17]/90 border border-white/10 p-5 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider ${
                    selectedCountry === 'china'
                      ? 'bg-red-950/70 text-red-300 border-red-500/40'
                      : 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40'
                  }`}
                >
                  {countryConfig.intakeLabel}
                </span>
                {countryConfig.studyVisaOnly && (
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-950/70 text-amber-300 border border-amber-500/40 inline-flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    <span>No Work Permit — Study Visa & Scholarships Only</span>
                  </span>
                )}
              </div>
              <h3 className="brand-font text-xl sm:text-2xl font-extrabold text-white">
                {countryConfig.headline}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">
                {countryConfig.subheadline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 self-start lg:self-auto flex-shrink-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-[#111622] px-4 py-2.5 rounded-xl border border-white/10">
                <ShieldCheck
                  className={`w-4 h-4 ${
                    selectedCountry === 'china' ? 'text-red-400' : 'text-emerald-400'
                  }`}
                />
                <span>{countryConfig.policyNote}</span>
              </div>
              <Link
                to={selectedCountry === 'china' ? '/china' : '/italy'}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-lg transition-all ${
                  selectedCountry === 'china'
                    ? 'bg-red-600 hover:bg-red-500'
                    : 'bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                <span>Open Full {countryConfig.name} Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Options Grid */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              pathways.length === 5 ? 'xl:grid-cols-3' : 'lg:grid-cols-2'
            } gap-4 sm:gap-5`}
          >
            {pathways.map((item) => {
              const Icon = getPathwayIcon(item.slug);
              const isItaly = item.country === 'italy';
              return (
                <button
                  key={`${item.country}-${item.slug}`}
                  type="button"
                  onClick={() => navigate(`/${item.country}/${item.slug}`)}
                  className={`text-left p-5 sm:p-6 rounded-2xl bg-[#111622]/90 border border-white/10 transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl spotlight-card ${
                    isItaly
                      ? 'hover:border-emerald-500/50 hover:shadow-emerald-950/30'
                      : 'hover:border-red-500/50 hover:shadow-red-950/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-110 ${
                          isItaly
                            ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-400'
                            : 'bg-red-950/70 border-red-500/40 text-red-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getBadgeClasses(
                          item.badgeColor
                        )}`}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <h4
                      className={`text-base sm:text-lg font-bold text-white transition-colors mb-2 ${
                        isItaly ? 'group-hover:text-emerald-400' : 'group-hover:text-red-400'
                      }`}
                    >
                      {item.shortTitle}
                    </h4>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 gap-2">
                      <span className="flex items-center gap-1.5 truncate">
                        <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{item.duration}</span>
                      </span>
                      <span className="flex items-center gap-1 text-emerald-400 font-semibold flex-shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>2027 Open</span>
                      </span>
                    </div>

                    <div
                      className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${
                        isItaly
                          ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-500/30 group-hover:bg-emerald-600 group-hover:text-white'
                          : 'bg-red-950/50 text-red-300 border border-red-500/30 group-hover:bg-red-600 group-hover:text-white'
                      }`}
                    >
                      <span>Open {item.shortTitle} Details</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};
