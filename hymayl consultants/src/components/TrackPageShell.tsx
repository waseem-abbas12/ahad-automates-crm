import React from 'react';
import { ArrowRight, GraduationCap, MessageSquare, ShieldAlert, Sparkles } from 'lucide-react';
import { type CountryId, Link, useRouter } from '../context/RouterContext';
import { buildWhatsAppHref } from '../config/contact';

interface NavTab {
  slug: string;
  label: string;
  path: string;
}

const CHINA_TABS: NavTab[] = [
  { slug: 'hub', label: 'China Overview', path: '/china' },
  { slug: 'language-course', label: 'Language Course (After Matric)', path: '/china/language-course' },
  { slug: 'bs-mbbs', label: 'BS or MBBS', path: '/china/bs-mbbs' },
  { slug: 'ms', label: 'MS (Master’s)', path: '/china/ms' },
  { slug: 'phd', label: 'PhD (Doctoral)', path: '/china/phd' },
  { slug: 'work-permit-z-visa', label: 'Work Permit (Z Visa)', path: '/china/work-permit-z-visa' },
];

const ITALY_TABS: NavTab[] = [
  { slug: 'hub', label: 'Italy Overview', path: '/italy' },
  { slug: 'mbbs', label: 'MBBS in Italy (IMAT)', path: '/italy/mbbs' },
  { slug: 'bs', label: 'BS / Bachelor’s', path: '/italy/bs' },
  { slug: 'ms', label: 'MS / Master’s', path: '/italy/ms' },
  { slug: 'phd', label: 'PhD (Funded)', path: '/italy/phd' },
  { slug: 'scholarships', label: '2027 Scholarships Target', path: '/italy/scholarships' },
];

interface TrackPageShellProps {
  country: CountryId;
  activeSlug: string;
  badge: string;
  title: string;
  accentTitle?: string;
  subtitle: string;
  programForApply: string;
  children: React.ReactNode;
}

export const TrackPageShell: React.FC<TrackPageShellProps> = ({
  country,
  activeSlug,
  badge,
  title,
  accentTitle,
  subtitle,
  programForApply,
  children,
}) => {
  const { navigate, setSelectedCountry, setApplyPrefill } = useRouter();
  const isItaly = country === 'italy';
  const tabs = isItaly ? ITALY_TABS : CHINA_TABS;

  const handleApply = () => {
    setApplyPrefill({ country, programTitle: programForApply });
    navigate('/apply');
  };

  const handleSwitchCountry = () => {
    const next: CountryId = isItaly ? 'china' : 'italy';
    setSelectedCountry(next);
    navigate(next === 'italy' ? '/italy' : '/china');
  };

  const whatsappHref = buildWhatsAppHref(
    `Assalam-o-Alaikum Humayl Consultants Team,\n\nI want complete 2027 guidance for:\n• Destination: ${country.toUpperCase()}\n• Program: ${programForApply}\n\nPlease share eligibility, fee/scholarship details, and admission process.`
  );

  return (
    <div className="py-10 sm:py-12 bg-[#05070B] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb + Country Switch */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
            <Link to="/" className="hover:text-red-400">
              Home
            </Link>
            <span>/</span>
            <Link
              to={isItaly ? '/italy' : '/china'}
              className={isItaly ? 'hover:text-emerald-400' : 'hover:text-red-400'}
            >
              {isItaly ? 'Italy (2027)' : 'China (2027)'}
            </Link>
            {activeSlug !== 'hub' && (
              <>
                <span>/</span>
                <span className="text-white font-semibold">{programForApply}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleSwitchCountry}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all self-start sm:self-auto flex items-center gap-2 ${
              isItaly
                ? 'bg-red-950/40 border-red-500/40 text-red-300 hover:bg-red-600 hover:text-white'
                : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white'
            }`}
          >
            <span>Switch to {isItaly ? 'China 2027 Portal' : 'Italy 2027 Portal'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Sub-Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {tabs.map((tab) => {
            const isActive = tab.slug === activeSlug;
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
                  isActive
                    ? isItaly
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/40'
                      : 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-400 shadow-md shadow-red-950/40'
                    : 'bg-[#0B0F17] text-slate-300 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* Italy Study Visa Only Policy Banner */}
        {isItaly && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-950/35 border border-amber-500/40 flex items-start sm:items-center gap-3 text-xs text-amber-200">
            <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span>
              <strong className="text-amber-300">Italy Policy (2027):</strong> We process{' '}
              <strong>Italy Study Visas & Scholarships ONLY</strong> (BS, MS, PhD). Work permit services for Italy are not offered.
            </span>
          </div>
        )}

        {/* Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0B0F17] via-[#141B28] to-[#0B0F17] border border-white/10 p-6 sm:p-10 lg:p-12 mb-12 overflow-hidden shadow-2xl">
          <div
            className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-[130px] pointer-events-none ${
              isItaly ? 'bg-emerald-500/12' : 'bg-red-600/15'
            }`}
          />
          <div className="max-w-3xl relative z-10">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold mb-4 ${
                isItaly
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                  : 'bg-red-950/60 border-red-500/40 text-red-300'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badge}</span>
            </div>

            <h1 className="brand-font text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              {title}{' '}
              {accentTitle && (
                <>
                  <br className="hidden sm:inline" />
                  <span className={isItaly ? 'text-gradient-gold' : 'text-gradient-red'}>
                    {accentTitle}
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-7">{subtitle}</p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleApply}
                className={`px-7 py-3.5 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl transition-all ${
                  isItaly
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-950/40'
                    : 'bg-gradient-to-r from-red-600 via-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 shadow-red-900/40'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Apply Online (2027 Intake)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#111622] hover:bg-[#161D2C] text-emerald-300 border border-emerald-500/30 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Consult Advisor on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated Page Content */}
        {children}
      </div>
    </div>
  );
};
