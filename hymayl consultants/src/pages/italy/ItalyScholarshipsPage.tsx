import React from 'react';
import { Award, CheckCircle2, FileCheck2, ShieldAlert } from 'lucide-react';
import { TrackPageShell } from '../../components/TrackPageShell';

export const ItalyScholarshipsPage: React.FC = () => {
  const regionalDsu = [
    { region: 'Tuscany (DSU Toscana)', univs: 'Pisa, Florence, Siena', benefit: 'Free Dorm + Free Canteen Meals + Up to €6,500/yr + Tuition Free' },
    { region: 'Lazio (LazioDiSCo)', univs: 'Sapienza, Tor Vergata, Roma Tre', benefit: 'Up to €7,000+/yr + Accommodation Support + Tuition Waiver' },
    { region: 'Lombardy (DSU Lombardia)', univs: 'PoliMi, University of Milan, Pavia', benefit: 'Up to €7,200/yr + Meal Card + Dormitory + Tuition Waiver' },
    { region: 'Emilia-Romagna (ER.GO)', univs: 'University of Bologna, Modena, Parma', benefit: 'Up to €6,600+/yr + Subsidized Housing + Tuition Waiver' },
    { region: 'Piedmont & Veneto (EDISU / ESU)', univs: 'PoliTo, Turin, Padua, Venice', benefit: 'Up to €6,500–€8,000/yr + Tuition Exemption' },
  ];

  return (
    <TrackPageShell
      country="italy"
      activeSlug="scholarships"
      badge="Italy 2027 • DSU, MAECI, IYT & Merit Grants"
      title="ITALY 2027 SCHOLARSHIPS"
      accentTitle="TARGET MASTER ROADMAP"
      subtitle="Italy's regional and national scholarship ecosystem enables Pakistani students to study BS, MS, and PhD degrees with zero tuition and generous living stipends — exclusively on a Type-D Study Visa."
      programForApply="Italy 2027 Scholarships Target (DSU / MAECI / IYT)"
    >
      {/* DSU Regional Breakdown Table */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-10 overflow-x-auto">
        <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-400" />
          <span>Regional DSU Scholarship Bodies Across Italy (2027)</span>
        </h2>
        <table className="w-full text-left text-xs border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
              <th className="py-3 pr-4">Regional Body</th>
              <th className="py-3 pr-4">Key Public Universities</th>
              <th className="py-3">Targeted Benefits</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {regionalDsu.map((r, i) => (
              <tr key={i} className="hover:bg-white/[0.02]">
                <td className="py-3.5 pr-4 font-bold text-white">{r.region}</td>
                <td className="py-3.5 pr-4 text-slate-300">{r.univs}</td>
                <td className="py-3.5 text-emerald-300 font-semibold">{r.benefit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ISEE Parificato + Strict Study Visa Policy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h3 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-amber-400" />
            <span>DSU / ISEE Parificato Pakistan Document Checklist</span>
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {[
              'NADRA Family Registration Certificate (FRC) — MOFA & Apostille legalized',
              'Father / Guardian Official Annual Income Certificate (translated & Apostilled)',
              'Family Property / Rental Asset Valuation Certificate (2025/2026 tax year)',
              'Family Bank Balance Certificate as of 31st December',
              'Official Italian Translation & Legalization / Apostille for CAF ISEE Parificato',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-amber-500/40 space-y-4">
          <h3 className="brand-font text-lg font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <span>Zero False Promises: Italy Study Visa Only</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Humayl Consultants strictly operates **educational & scholarship admissions** for Italy under the **Type-D National Study Visa**. We do **not** offer work permits, seasonal work visas, or fake job contracts for Italy.
          </p>
          <div className="p-4 rounded-2xl bg-[#111622] border border-white/10 text-xs text-emerald-300 font-semibold">
            Combine University Admission + Universitaly + DSU/MAECI/IYT + Clean Embassy Financial File for the strongest 2027 Italy Study Visa approval.
          </div>
        </div>
      </div>
    </TrackPageShell>
  );
};
