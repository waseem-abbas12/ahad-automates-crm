import React from 'react';
import { Award, CheckCircle2, FileCheck2, MapPin } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { TrackPageShell } from '../../components/TrackPageShell';
import { ITALY_UNIVERSITIES } from '../../data/universities';

export const ItalyMsPage: React.FC = () => {
  const msUnivs = ITALY_UNIVERSITIES.filter((u) => u.category === 'ITALY_MS' || u.category === 'ITALY_PHD');

  const grants = [
    {
      name: 'DSU Regional Scholarships',
      award: '100% Tuition Waiver + €6,500–€7,500/yr + Dorm & Meals',
      basis: 'Need-Based (ISEE Parificato Family Income)',
      window: 'Jun – Aug 2027',
    },
    {
      name: 'MAECI Government Scholarship',
      award: '€900/month (€9,000/yr) + Tuition Fee Exemption',
      basis: 'Merit + Pakistani Nationality Eligible',
      window: 'Feb – May 2027',
    },
    {
      name: 'Invest Your Talent in Italy (IYT)',
      award: '€1,000/month + Tuition Waiver + Corporate Internship',
      basis: 'Merit (Engineering, IT, Architecture, Management)',
      window: 'Jan – Mar 2027',
    },
    {
      name: 'University Excellence Waivers',
      award: '€8,000 – €11,000/yr (Padua, Unibo, PoliMi Gold/Platinum)',
      basis: 'CGPA / GRE / Portfolio Excellence',
      window: 'Nov 2026 – Apr 2027',
    },
  ];

  return (
    <TrackPageShell
      country="italy"
      activeSlug="ms"
      badge="Italy 2027 • Laurea Magistrale & Scholarships"
      title="MS / MASTER’S IN ITALY"
      accentTitle="(DSU, MAECI & IYT SCHOLARSHIPS)"
      subtitle="2-year English-taught Master's degrees in Italy's premier public universities. Designed for 16-year Pakistani graduates targeting DSU Regional Grants, MAECI, Invest Your Talent in Italy, and Merit Waivers under Type-D Study Visa."
      programForApply="MS / Master's in Italy (Study Visa & Scholarships 2027)"
    >
      {/* Key Specs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Duration & Credits', val: '2 Years (120 ECTS)' },
          { label: 'Education Required', val: '16 Years BS (CGPA 2.7+)' },
          { label: 'Target Grants', val: 'DSU, MAECI (€900/mo), IYT (€1,000/mo)' },
          { label: 'Visa Category', val: 'Type-D Study Visa Only' },
        ].map((c, i) => (
          <div key={i} className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1">{c.label}</div>
            <div className="text-sm font-bold text-white">{c.val}</div>
          </div>
        ))}
      </div>

      {/* MS Scholarships Comparison Table */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-10 overflow-x-auto">
        <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Italy 2027 MS Scholarship Target Matrix</span>
        </h2>
        <table className="w-full text-left text-xs border-collapse min-w-[650px]">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
              <th className="py-3 pr-4">Scholarship</th>
              <th className="py-3 pr-4">Funding Coverage</th>
              <th className="py-3 pr-4">Selection Basis</th>
              <th className="py-3">2027 Window</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {grants.map((g, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02]">
                <td className="py-3.5 pr-4 font-bold text-white">{g.name}</td>
                <td className="py-3.5 pr-4 text-emerald-300 font-semibold">{g.award}</td>
                <td className="py-3.5 pr-4 text-slate-300">{g.basis}</td>
                <td className="py-3.5 text-amber-300 font-semibold">{g.window}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Documents + Universities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h3 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-emerald-400" />
            <span>Required MS Italy Documents (2027)</span>
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {[
              '16-Year Bachelor’s Degree & Transcript (HEC, MOFA & Apostille / CIMEA)',
              'Europass CV, Statement of Purpose & 2 Academic Reference Letters',
              'IELTS 6.0+ or Official University Medium of Instruction (MOI)',
              'Course Syllabus / Module Descriptions (for ECTS equivalence)',
              'FRC & Official Family Income Docs for DSU ISEE Parificato',
              'Universitaly Pre-Enrollment & Type-D Study Visa Financial Support',
            ].map((d, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <h3 className="brand-font text-lg font-bold text-white">Top Italian MS Universities</h3>
          {msUnivs.map((u) => (
            <Link
              key={u.id}
              to={`/university/${u.id}`}
              className="p-4 rounded-2xl bg-[#0B0F17] border border-white/10 hover:border-emerald-500/40 transition-all flex items-center justify-between gap-4 group"
            >
              <div>
                <div className="text-sm font-bold text-white group-hover:text-emerald-400">{u.name}</div>
                <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-emerald-400" /> {u.city} • {u.scholarshipCoverage}
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-400 flex-shrink-0">Profile →</span>
            </Link>
          ))}
        </div>
      </div>
    </TrackPageShell>
  );
};
