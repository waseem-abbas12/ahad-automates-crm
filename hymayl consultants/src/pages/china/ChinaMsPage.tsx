import React from 'react';
import { Award, CheckCircle2, FileCheck2, GraduationCap, Sparkles } from 'lucide-react';
import { TrackPageShell } from '../../components/TrackPageShell';

export const ChinaMsPage: React.FC = () => {
  const scholarships = [
    {
      name: 'CSC Type B (University Track)',
      tuition: '100% Free',
      hostel: 'Free Campus Dorm',
      stipend: '3,000 RMB / mo',
      deadline: 'Jan – Mar 2027',
    },
    {
      name: 'CSC Type A (HEC Bilateral)',
      tuition: '100% Free',
      hostel: 'Free Campus Dorm',
      stipend: '3,000 RMB / mo',
      deadline: 'Dec 2026 – Jan 2027',
    },
    {
      name: 'Silk Road (Belt & Road)',
      tuition: '100% Free',
      hostel: 'Free Campus Dorm',
      stipend: '3,000 RMB / mo',
      deadline: 'Feb – Apr 2027',
    },
    {
      name: 'Provincial / Presidential Grant',
      tuition: '50% – 100% Free',
      hostel: 'Subsidized / Free',
      stipend: '1,000 – 2,000 RMB/mo',
      deadline: 'Mar – May 2027',
    },
  ];

  const disciplines = [
    'Artificial Intelligence & Machine Learning',
    'Computer Science & Cybersecurity',
    'Civil, Structural & Transportation Engineering',
    'Electrical, Power & Renewable Energy',
    'Mechanical, Robotics & Mechatronics',
    'Public Health, Pharmacy & Basic Medical Sciences',
    'MBA, Supply Chain & International Trade',
    'Biotechnology, Environmental & Material Science',
  ];

  return (
    <TrackPageShell
      country="china"
      activeSlug="ms"
      badge="China 2027 • 16-Year Postgraduate Track"
      title="MS (MASTER’S) & CSC SCHOLARSHIPS"
      accentTitle="IN CHINA (2027 INTAKE)"
      subtitle="2 to 3-year English-medium Master’s degrees across C9 & Double First-Class Chinese universities. Target 100% tuition waivers, free single/shared dormitories, and monthly stipends up to 3,000 RMB."
      programForApply="MS (Master's) & CSC Scholarship in China (2027)"
    >
      {/* 4 Spec Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Education Required', val: '16 Years (BS / BSc / BE)' },
          { label: 'Duration & Medium', val: '2–3 Years • 100% English' },
          { label: 'CSC Monthly Stipend', val: '3,000 RMB/month' },
          { label: '2027 Intake', val: 'September 2027' },
        ].map((c, i) => (
          <div key={i} className="p-5 rounded-2xl bg-[#0B0F17] border border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1">{c.label}</div>
            <div className="text-sm font-bold text-white">{c.val}</div>
          </div>
        ))}
      </div>

      {/* Scholarship Comparison Table */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-10 overflow-x-auto">
        <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>2027 MS Scholarship Coverage Comparison</span>
        </h2>
        <table className="w-full text-left text-xs border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
              <th className="py-3 pr-4">Scholarship Program</th>
              <th className="py-3 pr-4">Tuition Fee</th>
              <th className="py-3 pr-4">Accommodation</th>
              <th className="py-3 pr-4">Monthly Stipend</th>
              <th className="py-3">2027 Filing Window</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {scholarships.map((s, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02]">
                <td className="py-3.5 pr-4 font-bold text-white">{s.name}</td>
                <td className="py-3.5 pr-4 text-emerald-400 font-semibold">{s.tuition}</td>
                <td className="py-3.5 pr-4 text-slate-300">{s.hostel}</td>
                <td className="py-3.5 pr-4 font-bold text-amber-300">{s.stipend}</td>
                <td className="py-3.5 text-slate-300">{s.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Disciplines + Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h3 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-red-400" />
            <span>High-Demand 2027 MS Disciplines</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {disciplines.map((d, i) => (
              <div key={i} className="p-3 rounded-xl bg-[#111622] border border-white/5 text-xs text-slate-200 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10">
          <h3 className="brand-font text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-emerald-400" />
            <span>MS Application & CSC Document Dossier</span>
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {[
              '16-Year Bachelor’s Degree & Transcript (HEC & MOFA attested; CGPA 2.8+/4.0)',
              'Two Academic Recommendation Letters (Professor / Associate Professor)',
              'Study Plan / Research Proposal (800–1,200 words tailored to target lab)',
              'Professor Pre-Acceptance Letter (guided outreach by Humayl team)',
              'English Proficiency Certificate / IELTS (or University MOI)',
              'Valid Passport (under age 35), Physical Exam Form & Police Clearance',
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
