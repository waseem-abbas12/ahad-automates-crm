import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, FileCheck2, ShieldCheck, UtensilsCrossed } from 'lucide-react';
import { TrackPageShell } from '../../components/TrackPageShell';
import { RMB_TO_PKR_RATE } from '../../data/universities';

export const ChinaLanguagePage: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<'hsk12' | 'hsk34' | 'hsk5'>('hsk34');

  const levelDetails = {
    hsk12: {
      title: 'Semester 1: Foundation (HSK Level 1 – 2)',
      vocab: '300+ Core Words & Pinyin Mastery',
      focus: 'Survival Mandarin, pronunciation tones, daily campus communication, numbers, banking, and Halal food ordering.',
      outcome: 'Confident daily communication across Chinese cities within the first 16 weeks.',
    },
    hsk34: {
      title: 'Semester 2: Academic Bridge (HSK Level 3 – 4)',
      vocab: '1,200+ Words & Academic Reading/Writing',
      focus: 'Intermediate grammar, classroom comprehension, technical terminology, and official HSK-4 certification exam prep.',
      outcome: 'Qualifies directly for Chinese-taught BS/Diploma degrees and scholarship upgrades.',
    },
    hsk5: {
      title: 'Extended Track: Advanced HSK Level 5',
      vocab: '2,500+ Words & Business / Clinical Fluency',
      focus: 'Newspaper reading, formal essay writing, and hospital/corporate fluency for MBBS clinical or Z-Visa careers.',
      outcome: 'Competitive edge for university fellowships and China corporate roles.',
    },
  };

  const programs = [
    { city: 'Shenyang / Liaoning', univ: 'Liaoning & Shenyang Language Centers', tuitionRMB: 9500, dormRMB: 3500, intake: 'March & Sept 2027' },
    { city: 'Xi’an / Shaanxi', univ: 'Xi’an International Language Faculty', tuitionRMB: 11000, dormRMB: 4000, intake: 'March & Sept 2027' },
    { city: 'Wuhan / Hubei', univ: 'Wuhan Public University HSK Center', tuitionRMB: 12500, dormRMB: 4200, intake: 'September 2027' },
    { city: 'Hangzhou / Zhejiang', univ: 'Zhejiang Coastal Language Academy', tuitionRMB: 14000, dormRMB: 4500, intake: 'March & Sept 2027' },
  ];

  const active = levelDetails[selectedLevel];

  return (
    <TrackPageShell
      country="china"
      activeSlug="language-course"
      badge="China 2027 • Post-Matric Pathway"
      title="CHINESE LANGUAGE COURSE"
      accentTitle="AFTER MATRIC (HSK 1–4)"
      subtitle="Start your international education immediately after Matric / O-Level. A 1-year university Chinese language program builds HSK-4 fluency and opens direct progression into BS, technical diplomas, and scholarship tracks in China."
      programForApply="Chinese Language Course (After Matric - 2027)"
    >
      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Eligibility', val: 'Matric / O-Level Pass (50%+)' },
          { label: 'Duration', val: '1 Year (2 Semesters)' },
          { label: '2027 Intakes', val: 'March 2027 & Sept 2027' },
          { label: 'Visa Type', val: 'X1 / X2 Student Visa' },
        ].map((item, i) => (
          <div key={i} className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1">{item.label}</div>
            <div className="text-sm font-bold text-white">{item.val}</div>
          </div>
        ))}
      </div>

      {/* Interactive HSK Curriculum Explorer */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="brand-font text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-red-400" />
              <span>Interactive HSK Curriculum Roadmap</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">Select a stage to inspect what students master each semester.</p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {[
              { id: 'hsk12', label: 'Sem 1: HSK 1–2' },
              { id: 'hsk34', label: 'Sem 2: HSK 3–4' },
              { id: 'hsk5', label: 'Advanced: HSK 5' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedLevel(tab.id as 'hsk12' | 'hsk34' | 'hsk5')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  selectedLevel === tab.id
                    ? 'bg-red-600 text-white border-red-400'
                    : 'bg-[#111622] text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#111622] border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">Stage</span>
            <h3 className="text-base font-bold text-white mt-1">{active.title}</h3>
            <p className="text-xs text-amber-300 font-semibold mt-2">{active.vocab}</p>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Classroom Focus</span>
            <p className="text-xs text-slate-300 leading-relaxed mt-1">{active.focus}</p>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Academic Outcome</span>
            <p className="text-xs text-slate-300 leading-relaxed mt-1">{active.outcome}</p>
          </div>
        </div>
      </div>

      {/* 2027 Fee & City Comparison Table */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-10 overflow-x-auto">
        <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-5">
          2027 Chinese Language Programs & Fee Estimate
        </h2>
        <table className="w-full text-left text-xs border-collapse min-w-[620px]">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
              <th className="py-3 pr-4">City / Province</th>
              <th className="py-3 pr-4">Track</th>
              <th className="py-3 pr-4">Annual Tuition</th>
              <th className="py-3 pr-4">Annual Dorm</th>
              <th className="py-3">2027 Intake</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {programs.map((p, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02]">
                <td className="py-3.5 pr-4 font-bold text-white">{p.city}</td>
                <td className="py-3.5 pr-4 text-slate-300">{p.univ}</td>
                <td className="py-3.5 pr-4">
                  <span className="font-bold text-white">¥{p.tuitionRMB.toLocaleString()}</span>
                  <span className="text-slate-400 block text-[10px]">
                    ≈ ₨ {((p.tuitionRMB * RMB_TO_PKR_RATE) / 100000).toFixed(2)} Lakhs
                  </span>
                </td>
                <td className="py-3.5 pr-4 text-slate-300">¥{p.dormRMB.toLocaleString()}/yr</td>
                <td className="py-3.5 text-emerald-400 font-semibold">{p.intake}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Documents & Parental Safety */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h3 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-red-400" />
            <span>Required Documents (After Matric)</span>
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {[
              'Matric / O-Level Certificate & Marksheet (IBCC & MOFA attested)',
              'Valid Pakistani Passport (minimum 12 months validity)',
              'Foreigner Physical Examination Form & Blood Test',
              'Police Character Certificate',
              'Passport-size digital photos (white background)',
              'Parent / Guardian consent affidavit (if under 18 years old)',
            ].map((d, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 space-y-4">
          <h3 className="brand-font text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Under-18 Safety, Hostels & Halal Living</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Because post-Matric applicants are young, Humayl Consultants places students strictly inside gated public university campuses with biometric dormitories, separate girls hostels, and on-campus Qingzhen Halal canteens.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3.5 rounded-xl bg-[#111622] border border-white/10 flex items-center gap-2 text-slate-200">
              <UtensilsCrossed className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>Certified Halal Mess</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#111622] border border-white/10 flex items-center gap-2 text-slate-200">
              <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>24/7 Campus Wardens</span>
            </div>
          </div>
        </div>
      </div>
    </TrackPageShell>
  );
};
