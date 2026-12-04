import React, { useState } from 'react';
import { Briefcase, CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react';
import { TrackPageShell } from '../../components/TrackPageShell';

export const ChinaZVisaPage: React.FC = () => {
  const [category, setCategory] = useState<'A' | 'B'>('B');

  return (
    <TrackPageShell
      country="china"
      activeSlug="work-permit-z-visa"
      badge="China 2027 • Legal Work Visa Consultancy"
      title="CHINA WORK PERMIT CONSULTANCY"
      accentTitle="(Z VISA & RESIDENCE PERMIT)"
      subtitle="Compliant, transparent Z-Visa and Foreigner's Work Permit Notice consultancy for qualified engineers, corporate specialists, educators, and managers holding legitimate Chinese employer offers."
      programForApply="China Work Permit Consultancy (Z Visa - 2027)"
    >
      {/* Key Specs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Visa Category', val: 'Z Work Visa -> Residence Permit' },
          { label: 'Minimum Education', val: 'Bachelor’s Degree + 2 Yrs Exp.' },
          { label: 'Processing Window', val: '4 to 8 Weeks (Rolling 2027)' },
          { label: 'Compliance', val: '100% Legal Employer Sponsor' },
        ].map((item, i) => (
          <div key={i} className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1">{item.label}</div>
            <div className="text-sm font-bold text-white">{item.val}</div>
          </div>
        ))}
      </div>

      {/* Category A vs B Interactive Selector */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="brand-font text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-sky-400" />
              <span>Foreigner’s Work Permit Classification (Category A vs B)</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              China’s State Administration of Foreign Experts Affairs grades Z-Visa applicants by tier.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCategory('B')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                category === 'B'
                  ? 'bg-sky-600 text-white border-sky-400'
                  : 'bg-[#111622] text-slate-300 border-white/10'
              }`}
            >
              Category B (Standard Professionals)
            </button>
            <button
              type="button"
              onClick={() => setCategory('A')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                category === 'A'
                  ? 'bg-sky-600 text-white border-sky-400'
                  : 'bg-[#111622] text-slate-300 border-white/10'
              }`}
            >
              Category A (High-Level Talent)
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#111622] border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
          {category === 'B' ? (
            <>
              <div>
                <h3 className="font-bold text-sky-300 mb-2">Category B: Foreign Professionals (60+ Points)</h3>
                <p className="text-slate-300 leading-relaxed">
                  Applies to most engineers, IT specialists, corporate managers, and qualified teachers holding at least a Bachelor’s degree and 2 years of verified post-graduation work experience (or Chinese Master’s graduates under talent exceptions).
                </p>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Age typically 22–58 years
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> HEC/MOFA/Apostille legalized degree & police record required
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Official Chinese company Work Permit Notification Letter
                </li>
              </ul>
            </>
          ) : (
            <>
              <div>
                <h3 className="font-bold text-amber-300 mb-2">Category A: High-End Talent (85+ Points)</h3>
                <p className="text-slate-300 leading-relaxed">
                  For senior executives, PhD researchers, high-salary tech leads, or graduates from Top 100 global universities. Benefits from fast-track green channel processing without age-limit restrictions.
                </p>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Priority Work Permit Notice approval (5–7 working days)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Simplified document commitment options
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Eligible for multi-year Residence Permits
                </li>
              </ul>
            </>
          )}
        </div>
      </div>

      {/* Legalization & Z-Visa Roadmap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h3 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-sky-400" />
            <span>Z-Visa Document & Legalization Checklist</span>
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {[
              'Original Bachelor’s / Master’s Degree (HEC, MOFA & Apostille / Legalized)',
              '2+ Years Official Experience Letters matching job designation',
              'Notification Letter of Foreigner’s Work Permit (issued by Chinese authority)',
              'Police Character Certificate (MOFA & Apostille / Legalized)',
              'Signed Chinese Employment Contract & Medical Fitness Certificate',
              'Valid Pakistani Passport (minimum 12 months validity) + Photos',
            ].map((doc, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 space-y-4">
          <h3 className="brand-font text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Post-Arrival 30-Day Conversion Rule</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            A Chinese Z-Visa allows legal entry for employment and is valid for 30 days after arrival. Within those 30 days, your employer and our China liaison team guide you through:
          </p>
          <div className="space-y-2 text-xs text-slate-200">
            <div className="p-3 rounded-xl bg-[#111622] border border-white/10">1. Local Police Temporary Residence Registration (within 24 hours)</div>
            <div className="p-3 rounded-xl bg-[#111622] border border-white/10">2. China Medical Re-Verification & Foreigner’s Work Permit Card</div>
            <div className="p-3 rounded-xl bg-[#111622] border border-white/10">3. Exit-Entry Bureau 1-to-2 Year Work Residence Permit Stamping</div>
          </div>
        </div>
      </div>
    </TrackPageShell>
  );
};
