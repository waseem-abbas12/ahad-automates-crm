import React from 'react';
import { Award, CheckCircle2, FileCheck2, GraduationCap, MapPin } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { TrackPageShell } from '../../components/TrackPageShell';
import { ITALY_UNIVERSITIES } from '../../data/universities';

export const ItalyBsPage: React.FC = () => {
  const bsUnivs = ITALY_UNIVERSITIES.filter((u) => u.category === 'ITALY_BS');

  const programs = [
    'Applied Computer Science & Artificial Intelligence',
    'Computer, Electronic & Mechanical Engineering (English)',
    'Economics, Management & Finance',
    'Information Engineering & Data Analytics',
    'Bioinformatics & Life Sciences',
    'Global Humanities & International Relations',
  ];

  return (
    <TrackPageShell
      country="italy"
      activeSlug="bs"
      badge="Italy 2027 • Undergraduate Study Visa & DSU Target"
      title="BS / BACHELOR’S IN ITALY"
      accentTitle="(STUDY VISA & DSU SCHOLARSHIP)"
      subtitle="3-year English-taught Bachelor's programs at Italian public universities. Target DSU Regional Scholarships covering 100% tuition fee waiver plus €6,000–€7,500/year living stipend & subsidized accommodation."
      programForApply="BS / Bachelor's in Italy (Study Visa & DSU 2027)"
    >
      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Duration & Credits', val: '3 Years (180 ECTS)' },
          { label: 'Qualification', val: '12 Years (FSc / A-Level / FA)' },
          { label: 'DSU Stipend Target', val: '€6,000 – €7,500 / yr + Tuition Free' },
          { label: 'Visa Category', val: 'Type-D Study Visa Only' },
        ].map((m, i) => (
          <div key={i} className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1">{m.label}</div>
            <div className="text-sm font-bold text-white">{m.val}</div>
          </div>
        ))}
      </div>

      {/* English BS Majors & Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h2 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-emerald-400" />
            <span>Top English-Taught Bachelor’s Majors (2027)</span>
          </h2>
          <div className="space-y-2.5">
            {programs.map((p, i) => (
              <div key={i} className="p-3 rounded-xl bg-[#111622] border border-white/5 text-xs sm:text-sm text-slate-200 flex items-center gap-2.5">
                <Award className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h2 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-amber-400" />
            <span>BS Italy Documents & TOLC / CIMEA Guide</span>
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {[
              'Matric & FSc / A-Level Certificates (IBCC, MOFA & Apostille / CIMEA)',
              'IELTS 5.5–6.0 (or English Medium Certificate where accepted)',
              'TOLC-I / TIL-I / SAT test preparation (for Engineering & CS seats)',
              'Europass CV, Motivation Letter & Valid Passport',
              'Family Registration Certificate (FRC) & Official Income Proof for ISEE Parificato',
              'Universitaly Pre-Enrollment Summary & Type-D Study Visa File',
            ].map((doc, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Featured BS Italian Universities */}
      <div>
        <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-5">
          Top Italian Public Universities for 2027 Bachelor’s
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {bsUnivs.map((u) => (
            <Link
              key={u.id}
              to={`/university/${u.id}`}
              className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10 hover:border-emerald-500/40 transition-all block group"
            >
              <div className="flex items-center justify-between text-[10px] font-bold mb-2">
                <span className="text-emerald-300 bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-500/30">
                  {u.badge}
                </span>
                <span className="text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-emerald-400" /> {u.city}
                </span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 mb-1">{u.name}</h3>
              <p className="text-xs text-slate-400 mb-3">{u.ranking}</p>
              <p className="text-[11px] text-emerald-300 font-semibold border-t border-white/10 pt-3">
                {u.scholarshipCoverage}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </TrackPageShell>
  );
};
