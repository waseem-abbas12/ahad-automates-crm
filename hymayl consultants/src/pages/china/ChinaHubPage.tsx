import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Microscope,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { TrackPageShell } from '../../components/TrackPageShell';
import { UNIVERSITIES, RMB_TO_PKR_RATE } from '../../data/universities';

export const ChinaHubPage: React.FC = () => {
  const tracks = [
    {
      path: '/china/language-course',
      title: 'Language Course (After Matric)',
      tag: 'HSK 1–4 • 1 Year',
      icon: BookOpen,
      summary: 'Start directly after Matric/O-Level with intensive Mandarin training and progress seamlessly into Chinese BS or diploma tracks.',
      metric: '8,000 – 14,000 RMB/yr',
    },
    {
      path: '/china/bs-mbbs',
      title: 'BS & MBBS Programs',
      tag: '43 MOE Medical + C9 Tech',
      icon: Stethoscope,
      summary: '100% English-medium MBBS (PM&DC NOC eligible) and BS Engineering, AI, CS & Business degrees with Silk Road merit grants.',
      metric: 'March & Sept 2027',
    },
    {
      path: '/china/ms',
      title: 'MS (Master’s & CSC)',
      tag: '16-Year Education • Funded',
      icon: Award,
      summary: '2–3 year Master’s programs targeting CSC Type A/B, Silk Road & Presidential Scholarships with ~3,000 RMB/mo stipend.',
      metric: '100% Tuition + Stipend',
    },
    {
      path: '/china/phd',
      title: 'PhD (Doctoral Fellowships)',
      tag: '18-Year Education • 3,500 RMB/mo',
      icon: Microscope,
      summary: '3–4 year funded doctoral research with supervisor acceptance letter matching, private campus studio & 3,500 RMB monthly grant.',
      metric: 'CSC / ANSO Fellowships',
    },
    {
      path: '/china/work-permit-z-visa',
      title: 'Work Permit Consultancy (Z Visa)',
      tag: 'Legal Z-Visa • Category A/B',
      icon: Briefcase,
      summary: 'Foreigner’s Work Permit Notice verification, HEC/MOFA/Apostille degree legalization, Embassy Z-Visa & 30-day Residence Permit.',
      metric: '4–8 Weeks Processing',
    },
  ];

  return (
    <TrackPageShell
      country="china"
      activeSlug="hub"
      badge="China 2027 Portal • Study & Z-Visa Consultancy"
      title="COMPLETE CHINA STUDY & WORK"
      accentTitle="PATHWAYS FOR 2027"
      subtitle="Humayl Consultants SMC (Pvt) Limited manages every legal pathway to China — from post-Matric Language Courses and English-medium BS/MBBS to fully-funded CSC MS/PhD scholarships and Z-Visa Work Permit Consultancy."
      programForApply="China 2027 Study / Z-Visa Pathway"
    >
      {/* 5 Dedicated China Tracks */}
      <div className="mb-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="brand-font text-2xl sm:text-3xl font-extrabold text-white">
              ALL 5 CHINA 2027 TRACKS
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Open any dedicated program page below for full fee structures, eligibility rules, and document checklists.
            </p>
          </div>
          <Link
            to="/programs"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-red-300"
          >
            <span>Full University Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tracks.map((t) => {
            const Icon = t.icon;
            return (
              <Link
                key={t.path}
                to={t.path}
                className="p-6 rounded-3xl bg-[#0B0F17] border border-white/10 hover:border-red-500/50 transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl hover:shadow-red-950/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-red-950/70 border border-red-500/40 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-red-950/70 text-red-300 border border-red-500/30">
                      {t.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors mb-2">
                    {t.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{t.summary}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-bold">
                  <span className="text-emerald-400">{t.metric}</span>
                  <span className="text-red-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Open Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 2027 China Intake Calendar */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-14">
        <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-red-400" />
          <span>2027 China Intake & Scholarship Calendar</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              window: 'Dec 2026 – Feb 2027',
              title: 'March 2027 Spring Intake & CSC Window',
              desc: 'Accelerated admissions for Jinzhou Medical, Language Courses, and primary CSC Type A/B MS & PhD scholarship filings.',
            },
            {
              window: 'Mar 2027 – Jul 2027',
              title: 'September 2027 Primary National Intake',
              desc: 'All 43 MOE English MBBS colleges, C9 BS Engineering/AI programs, Silk Road & Provincial scholarships open.',
            },
            {
              window: 'Year-Round 2027',
              title: 'Z-Visa Work Permit Consultancy',
              desc: 'Rolling processing for Foreigner’s Work Permit Notice, HEC/MOFA/Apostille legalization, and Chinese Z-Visa stamping.',
            },
          ].map((c, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#111622] border border-white/[0.08]">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-red-950 text-red-300 border border-red-500/30">
                {c.window}
              </span>
              <h3 className="text-sm font-bold text-white mt-3 mb-1.5">{c.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Chinese Universities Preview */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="brand-font text-xl sm:text-2xl font-bold text-white">
            Featured Chinese Partner Universities (2027)
          </h2>
          <Link to="/programs" className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {UNIVERSITIES.slice(0, 3).map((u) => (
            <Link
              key={u.id}
              to={`/university/${u.id}`}
              className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10 hover:border-red-500/40 transition-all block group"
            >
              <div className="flex items-center justify-between text-[10px] font-bold mb-2">
                <span className="text-red-300 bg-red-950/70 px-2 py-0.5 rounded border border-red-500/30">
                  {u.intakeSeason}
                </span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> MOE Listed
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-red-400 mb-1">{u.name}</h3>
              <p className="text-xs text-slate-400 mb-3">{u.city}, {u.province}</p>
              <div className="text-xs font-bold text-white flex items-center justify-between pt-3 border-t border-white/10">
                <span>₨ {((u.tuitionFeeRMB * RMB_TO_PKR_RATE) / 100000).toFixed(2)} Lakhs/yr</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </TrackPageShell>
  );
};
