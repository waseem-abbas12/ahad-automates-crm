import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { type CountryId, Link, useRouter } from '../context/RouterContext';
import { COUNTRIES, getPathway, getPathwaysByCountry } from '../data/pathways';

interface PathwayDetailPageProps {
  country: string;
  slug: string;
}

export const PathwayDetailPage: React.FC<PathwayDetailPageProps> = ({ country, slug }) => {
  const { navigate, setSelectedCountry, setApplyPrefill } = useRouter();
  const normalizedCountry: CountryId = country === 'italy' ? 'italy' : 'china';
  const countryConfig = COUNTRIES[normalizedCountry];
  const siblings = getPathwaysByCountry(normalizedCountry);
  const pathway = getPathway(normalizedCountry, slug) || siblings[0];

  const isItaly = normalizedCountry === 'italy';

  const handleBackToCountry = () => {
    setSelectedCountry(normalizedCountry);
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('destinations');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleApplyClick = () => {
    setApplyPrefill({
      country: normalizedCountry,
      programTitle: pathway.title,
    });
    navigate('/apply');
  };

  const whatsappText = encodeURIComponent(
    `Assalam-o-Alaikum Humayl Consultants Team,\n\nI want complete 2027 details for:\n• Country: ${countryConfig.name}\n• Program: ${pathway.title}\n• Intake: ${pathway.intake}\n\nPlease share eligibility, fee/scholarship details, and document requirements.`
  );

  return (
    <div className="py-10 sm:py-14 bg-[#05070B] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb + Back Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
            <Link to="/" className="hover:text-red-400">
              Home
            </Link>
            <span>/</span>
            <button
              type="button"
              onClick={handleBackToCountry}
              className="hover:text-red-400 font-semibold"
            >
              {countryConfig.name} (2027)
            </button>
            <span>/</span>
            <span className="text-white font-semibold">{pathway.shortTitle}</span>
          </div>

          <button
            type="button"
            onClick={handleBackToCountry}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B0F17] border border-white/10 hover:border-white/25 text-xs font-bold text-slate-200 hover:text-white self-start sm:self-auto transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {countryConfig.name} Options</span>
          </button>
        </div>

        {/* Sibling Track Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {siblings.map((sib) => {
            const active = sib.slug === pathway.slug;
            return (
              <button
                key={sib.slug}
                type="button"
                onClick={() => navigate(`/pathway/${normalizedCountry}/${sib.slug}`)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
                  active
                    ? isItaly
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/40'
                      : 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-400 shadow-md shadow-red-950/40'
                    : 'bg-[#0B0F17] text-slate-300 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {sib.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Italy Study Visa Only Notice */}
        {isItaly && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-950/35 border border-amber-500/40 flex items-start sm:items-center gap-3 text-xs text-amber-200">
            <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span>
              <strong className="text-amber-300">Italy Policy Notice:</strong> Humayl Consultants handles{' '}
              <strong>Italy Study Visas & Scholarships ONLY</strong> (BS, MS, PhD). We do not process work permits for Italy.
            </span>
          </div>
        )}

        {/* Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0B0F17] via-[#141B28] to-[#0B0F17] border border-white/10 p-6 sm:p-10 mb-10 overflow-hidden shadow-2xl">
          <div
            className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-[130px] pointer-events-none ${
              isItaly ? 'bg-emerald-500/10' : 'bg-red-600/15'
            }`}
          />

          <div className="max-w-3xl relative z-10">
            <div className="flex items-center gap-2 flex-wrap mb-4">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                  isItaly
                    ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
                    : 'bg-red-950/70 border-red-500/40 text-red-300'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {countryConfig.name} • {pathway.tag}
                </span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-slate-200">
                2027 Intake Open
              </span>
            </div>

            <h1 className="brand-font text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              {pathway.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-7">
              {pathway.summary}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleApplyClick}
                className={`px-7 py-3.5 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl transition-all ${
                  isItaly
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-950/40'
                    : 'bg-gradient-to-r from-red-600 via-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 shadow-red-900/40'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Apply Online for 2027 Intake</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/923000000000?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#111622] hover:bg-[#161D2C] text-emerald-300 border border-emerald-500/30 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Ask Counselor on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick 4-Card Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-red-400" />
              <span>Duration</span>
            </div>
            <div className="text-sm font-bold text-white">{pathway.duration}</div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>2027 Intake</span>
            </div>
            <div className="text-sm font-bold text-white">{pathway.intake}</div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Visa Category</span>
            </div>
            <div className="text-sm font-bold text-emerald-300">{pathway.visaType}</div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Funding / Fee Overview</span>
            </div>
            <div className="text-xs font-semibold text-slate-200 leading-relaxed">
              {pathway.fundingOrFee}
            </div>
          </div>
        </div>

        {/* Eligibility Card */}
        <div className="p-6 rounded-3xl bg-[#0B0F17] border border-white/10 mb-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-red-400 mb-2">
            Minimum Eligibility Criteria (2027)
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">{pathway.eligibility}</p>
        </div>

        {/* Two-Column Details: Highlights + Required Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
            <h2 className="brand-font text-xl font-bold text-white mb-5">
              Key Program Highlights
            </h2>
            <ul className="space-y-3">
              {pathway.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2
                    className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                      isItaly ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
            <h2 className="brand-font text-xl font-bold text-white mb-5 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-amber-400" />
              <span>Required Documents Checklist</span>
            </h2>
            <ul className="space-y-3">
              {pathway.documents.map((doc, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <span className="w-5 h-5 rounded-md bg-white/[0.06] border border-white/10 text-[10px] font-bold text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4-Step Process */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-10">
          <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-6">
            2027 Step-by-Step Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pathway.processSteps.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-2xl bg-[#111622] border border-white/[0.08] flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`brand-font text-2xl font-black block mb-2 ${
                      isItaly ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {s.step}
                  </span>
                  <h3 className="text-sm font-bold text-white mb-1.5">{s.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Extra Portals (e.g. for BS & MBBS China) */}
        {pathway.extraLinks && pathway.extraLinks.length > 0 && (
          <div className="p-6 rounded-3xl bg-gradient-to-r from-red-950/40 via-[#0B0F17] to-[#0B0F17] border border-red-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white">
                Explore Gazetted Universities & Fee Packages
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Compare 2027 tuition packages, PM&DC recognition, and hostel details across China.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {pathway.extraLinks.map((lnk) => (
                <Link
                  key={lnk.path}
                  to={lnk.path}
                  className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <span>{lnk.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
