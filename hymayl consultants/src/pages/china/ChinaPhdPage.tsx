import React from 'react';
import { Award, CheckCircle2, FileCheck2, Microscope, Users2 } from 'lucide-react';
import { TrackPageShell } from '../../components/TrackPageShell';

export const ChinaPhdPage: React.FC = () => {
  const fellowships = [
    {
      title: 'CSC PhD Full Fellowship (Type A & B)',
      benefit: '100% Tuition + Private Single Dorm + 3,500 RMB/month + Comprehensive Insurance',
      target: 'MS/MPhil graduates under 40 with CGPA 3.0+/4.0',
    },
    {
      title: 'ANSO Scholarship for Young Talents',
      benefit: 'UCAS / USTC Research Labs + up to 6,000–7,000 RMB/month stipend (for top researchers)',
      target: 'Strong research publications & supervisor endorsement',
    },
    {
      title: 'University Presidential PhD Grant',
      benefit: 'Full Tuition Waiver + Campus Accommodation + 2,500–3,500 RMB/month assistantship',
      target: 'Direct university nomination with supervisor acceptance',
    },
  ];

  return (
    <TrackPageShell
      country="china"
      activeSlug="phd"
      badge="China 2027 • 18-Year Doctoral Research"
      title="PhD & RESEARCH FELLOWSHIPS"
      accentTitle="IN CHINA (3,500+ RMB/MO)"
      subtitle="3 to 4-year fully-funded Doctoral programs at China's C9 & Double First-Class laboratories. We assist MPhil/MS graduates from professor acceptance outreach and research proposal crafting to CSC/ANSO funding and X1 visa."
      programForApply="PhD Doctoral Fellowship in China (2027)"
    >
      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Qualification', val: '18 Years (MS / MPhil)' },
          { label: 'Duration', val: '3 to 4 Years Full-Time' },
          { label: 'Stipend Tier', val: '3,500 – 7,000 RMB/mo' },
          { label: 'Housing', val: 'Private Single Dorm Room' },
        ].map((m, i) => (
          <div key={i} className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1">{m.label}</div>
            <div className="text-sm font-bold text-white">{m.val}</div>
          </div>
        ))}
      </div>

      {/* Fellowship Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {fellowships.map((f, i) => (
          <div key={i} className="p-6 rounded-3xl bg-[#0B0F17] border border-white/10 hover:border-emerald-500/40 transition-all">
            <div className="w-11 h-11 rounded-xl bg-amber-950/70 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
            <p className="text-xs text-emerald-300 font-semibold leading-relaxed mb-3">{f.benefit}</p>
            <p className="text-xs text-slate-400 leading-relaxed border-t border-white/10 pt-3">{f.target}</p>
          </div>
        ))}
      </div>

      {/* Supervisor Strategy & Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h3 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Users2 className="w-5 h-5 text-red-400" />
            <span>Supervisor Acceptance & Proposal Support</span>
          </h3>
          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              Securing a <strong className="text-white">Professor Pre-Acceptance Letter</strong> increases CSC and university scholarship selection chances dramatically. Our doctoral desk maps your MPhil thesis keywords to active Chinese supervisors.
            </p>
            <div className="p-4 rounded-2xl bg-[#111622] border border-white/10 space-y-2 text-xs">
              <div className="font-bold text-white flex items-center gap-2">
                <Microscope className="w-4 h-4 text-red-400" />
                <span>What Humayl Prepares With You:</span>
              </div>
              <p className="text-slate-400">
                1. Targeted Faculty Shortlisting • 2. Tailored Academic Email Pitch • 3. 1,500-word Research Proposal Structuring • 4. Department Oral Interview Coaching.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h3 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-emerald-400" />
            <span>PhD 2027 Document Checklist</span>
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {[
              'MS/MPhil & BS Degrees + Transcripts (HEC & MOFA attested)',
              'Doctoral Research Proposal (1,500+ words with methodology & references)',
              'Two Academic Reference Letters from Professors / PhD Supervisors',
              'Academic CV with SCI / HEC-recognized publications & MPhil abstract',
              'Supervisor Acceptance Letter & English Proficiency Certificate',
              'Valid Passport (under age 40), Medical Form & Police Clearance',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TrackPageShell>
  );
};
