import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Laptop, MapPin, ShieldCheck, Stethoscope } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { TrackPageShell } from '../../components/TrackPageShell';
import { UNIVERSITIES, RMB_TO_PKR_RATE } from '../../data/universities';

export const ChinaBsMbbsPage: React.FC = () => {
  const [activeStream, setActiveStream] = useState<'MBBS' | 'BS'>('MBBS');

  const mbbsList = UNIVERSITIES.filter((u) => u.category === 'MBBS' || u.category === 'BDS');
  const bsList = UNIVERSITIES.filter((u) => u.category === 'TECH_ENGINEERING');
  const shown = activeStream === 'MBBS' ? mbbsList : bsList;

  return (
    <TrackPageShell
      country="china"
      activeSlug="bs-mbbs"
      badge="China 2027 • Undergraduate Admissions"
      title="BS & MBBS PROGRAMS"
      accentTitle="IN CHINA (2027 INTAKE)"
      subtitle="Choose between 100% English-medium MBBS/BDS across 43 MOE-gazetted PM&DC-approved medical colleges, or 4-year BS degrees in AI, Computer Science, Engineering, and Business at China's top C9 & Double First-Class universities."
      programForApply={
        activeStream === 'MBBS'
          ? 'MBBS in China (100% English Medium - 2027)'
          : 'BS Engineering / AI / Computer Science in China (2027)'
      }
    >
      {/* Stream Toggle: BS vs MBBS */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0B0F17] border border-white/10 mb-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveStream('MBBS')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
              activeStream === 'MBBS'
                ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-900/30'
                : 'bg-[#111622] text-slate-300 border-white/10 hover:text-white'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>MBBS / BDS (Medical Track)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveStream('BS')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
              activeStream === 'BS'
                ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-900/30'
                : 'bg-[#111622] text-slate-300 border-white/10 hover:text-white'
            }`}
          >
            <Laptop className="w-4 h-4" />
            <span>BS (AI, CS, Engineering & Business)</span>
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <Link to="/mbbs-in-china" className="font-bold text-red-400 hover:text-red-300">
            43 MOE Medical Gazette →
          </Link>
          <span className="text-slate-600">|</span>
          <Link to="/programs" className="font-bold text-slate-300 hover:text-white">
            All Universities →
          </Link>
        </div>
      </div>

      {/* Stream Specific Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="p-6 rounded-3xl bg-[#0B0F17] border border-white/10">
          <div className="text-[10px] font-bold uppercase tracking-wider text-red-400 mb-2">
            {activeStream === 'MBBS' ? 'Medical Duration & Medium' : 'BS Duration & Disciplines'}
          </div>
          <h3 className="text-lg font-bold text-white mb-2">
            {activeStream === 'MBBS'
              ? '5 Years Study + 1 Year Internship (English)'
              : '4 Years Honours BS (100% English)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {activeStream === 'MBBS'
              ? 'Official MOE English-medium curriculum preparing students for PM&DC NLE, USMLE, and PLAB alongside HSK-4 clinical communication.'
              : 'Specialize in Artificial Intelligence, Software Engineering, Data Science, Civil/Mechanical Engineering, Robotics, or International Business.'}
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[#0B0F17] border border-white/10">
          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-2">
            2027 Eligibility Rules
          </div>
          <h3 className="text-lg font-bold text-white mb-2">
            {activeStream === 'MBBS' ? 'FSc Pre-Medical 60%+ & MDCAT' : 'FSc / ICS / A-Level 60%+'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {activeStream === 'MBBS'
              ? 'PM&DC requires at least 60% in FSc Pre-Medical and qualifying MDCAT 55%+ for foreign medical NOC eligibility.'
              : 'Minimum 60% in FSc Pre-Engineering, ICS, or equivalent A-Levels; 75%+ recommended for Silk Road & University tuition waivers.'}
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[#0B0F17] border border-white/10">
          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-2">
            Tuition & Scholarships (2027)
          </div>
          <h3 className="text-lg font-bold text-white mb-2">
            {activeStream === 'MBBS' ? '18,000 – 36,000 RMB / Year' : '50% – 100% Merit Waivers'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {activeStream === 'MBBS'
              ? 'Direct university bank transfer (zero hidden markups). Academic merit awards of 5,000–20,000 RMB/yr from 2nd year onwards.'
              : 'High-merit Pakistani applicants qualify for Silk Road, Provincial, and Presidential Tuition Waivers across top Chinese tech universities.'}
          </p>
        </div>
      </div>

      {/* Matching Universities Grid */}
      <div className="mb-10">
        <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-5">
          {activeStream === 'MBBS'
            ? 'Verified 2027 MBBS & BDS Universities'
            : 'Top 2027 BS Engineering & Computer Science Universities'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((u) => {
            const pkr = Math.round(u.tuitionFeeRMB * RMB_TO_PKR_RATE);
            return (
              <div
                key={u.id}
                className="rounded-3xl bg-[#0B0F17] border border-white/10 hover:border-red-500/40 transition-all overflow-hidden flex flex-col justify-between group"
              >
                <Link to={`/university/${u.id}`} className="block relative h-44 overflow-hidden">
                  <img
                    src={u.image}
                    alt={u.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/30 to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-red-600 text-white">
                      {u.intakeSeason}
                    </span>
                    {u.moeListed && (
                      <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-950/90 text-emerald-300 border border-emerald-500/40">
                        MOE Listed
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 text-xs text-slate-200 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                    <span>{u.city}, {u.province}</span>
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <Link
                      to={`/university/${u.id}`}
                      className="text-base font-bold text-white hover:text-red-400 transition-colors block mb-1"
                    >
                      {u.name}
                    </Link>
                    <p className="text-xs text-slate-400 mb-3">{u.ranking}</p>
                    <ul className="space-y-1.5 mb-4">
                      {u.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 block">Annual Tuition</span>
                      <span className="text-sm font-black text-white">
                        ₨ {(pkr / 100000).toFixed(2)} Lakhs
                      </span>
                    </div>
                    <Link
                      to={`/university/${u.id}`}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <span>Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PM&DC & Career Guarantee Strip */}
      <div className="p-6 rounded-3xl bg-[#0B0F17] border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-white">
              Need instant eligibility matching for your FSc marks & budget?
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Use our interactive 60-second admission calculator or explore the complete 2027 China university directory.
            </p>
          </div>
        </div>
        <Link
          to="/programs"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex-shrink-0"
        >
          Open University Directory
        </Link>
      </div>
    </TrackPageShell>
  );
};
