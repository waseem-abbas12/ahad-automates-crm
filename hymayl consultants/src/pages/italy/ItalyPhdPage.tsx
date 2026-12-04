import React from 'react';
import { Award, CheckCircle2, FileCheck2, Microscope } from 'lucide-react';
import { TrackPageShell } from '../../components/TrackPageShell';

export const ItalyPhdPage: React.FC = () => {
  return (
    <TrackPageShell
      country="italy"
      activeSlug="phd"
      badge="Italy 2027 • Doctoral Fellowships & Study Visa"
      title="FUNDED PhD IN ITALY"
      accentTitle="(€16,243+/YR FELLOWSHIP)"
      subtitle="3-year English-language Doctoral research fellowships across Italian public universities and national research institutes (CNR, IIT, INFN). Tuition-exempt with national stipend and Type-D Study Visa."
      programForApply="PhD in Italy (Funded Research & Study Visa 2027)"
    >
      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Duration', val: '3 Years Full-Time' },
          { label: 'National Stipend', val: '€16,243+ / yr Gross' },
          { label: 'Abroad Research Bonus', val: '+50% Stipend Supplement' },
          { label: 'Visa Category', val: 'Type-D Study Visa Only' },
        ].map((c, i) => (
          <div key={i} className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1">{c.label}</div>
            <div className="text-sm font-bold text-white">{c.val}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 space-y-4">
          <h2 className="brand-font text-lg font-bold text-white flex items-center gap-2">
            <Microscope className="w-5 h-5 text-emerald-400" />
            <span>How Italian PhD Selection Works in 2027</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Italian public universities publish competitive national & PNRR-funded doctoral calls throughout Spring and Summer 2027. Most PhD scholarship holders pay zero regional tuition and receive monthly fellowship disbursements plus a dedicated research travel budget.
          </p>
          <div className="p-4 rounded-2xl bg-[#111622] border border-white/10 text-xs space-y-2">
            <div className="font-bold text-emerald-300 flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              <span>Humayl PhD Advisory Support:</span>
            </div>
            <p className="text-slate-400">
              Doctoral call tracking, research proposal structuring aligned to Italian labs, mock oral interview coaching, CIMEA/DOV & Type-D Study Visa filing.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h2 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-amber-400" />
            <span>PhD Italy Document Checklist</span>
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {[
              'MS / MPhil & BS Degrees + Transcripts (HEC, MOFA & CIMEA / DOV)',
              'Research Proposal tailored to the published Italian doctoral call',
              'Academic CV, MPhil Thesis Abstract & Publications List',
              '2–3 Academic Recommendation Letters',
              'English Proficiency Proof & Valid Passport',
              'Official PhD Fellowship Award Letter + Universitaly for Type-D Study Visa',
            ].map((d, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TrackPageShell>
  );
};
