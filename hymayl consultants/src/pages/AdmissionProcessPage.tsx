import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { buildWhatsAppHref } from '../config/contact';

export const AdmissionProcessPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'CHINA_X1' | 'CHINA_Z' | 'ITALY_D'>('CHINA_X1');

  const chinaX1Steps = [
    {
      step: 'Step 01',
      title: 'Free Profile Assessment & University Matching',
      time: 'Day 1 - 2',
      desc: 'Submit scanned copies of your Matric, FSc / A-Level, BS/MS, and Passport. Our board evaluates your eligibility for Language Course, BS/MBBS, MS, or PhD in China.',
      bullets: ['PM&DC / CSC eligibility check', 'MOE English university shortlist', 'Zero initial registration fee'],
    },
    {
      step: 'Step 02',
      title: 'Direct University Admission Notice Dispatch',
      time: 'Day 5 - 10',
      desc: 'Your file is submitted directly to the university international dean office. Upon acceptance, the university issues your official 2027 Admission Letter.',
      bullets: ['Direct university communication', 'Seat reservation confirmed', 'Official offer letter issued'],
    },
    {
      step: 'Step 03',
      title: 'JW201 / JW202 / DQ Visa Form Issuance',
      time: 'Week 2 - 4',
      desc: 'The university registers your admission with the Ministry of Education in Beijing to generate your official JW201/JW202 or DQ Visa Authorization Form.',
      bullets: ['Government visa authorization', 'Required for X1/X2 Visa stamping'],
    },
    {
      step: 'Step 04',
      title: 'Document Attestation (IBCC / HEC & MOFA)',
      time: 'Week 3 - 4',
      desc: 'Humayl guides you through authenticating your educational certificates from IBCC/HEC and MOFA alongside the Foreigner Physical Exam.',
      bullets: ['IBCC / HEC attestation guide', 'MOFA stamp verification', 'Designated clinic medical check'],
    },
    {
      step: 'Step 05',
      title: 'Chinese Embassy X1 Student Visa & Departure',
      time: 'Week 4 - 5',
      desc: 'Biometric submission at the Chinese Visa Application Service Center in Islamabad, Lahore, or Karachi, followed by group flight and airport reception in China.',
      bullets: ['100% visa guidance', 'Airport pickup & dorm room handover'],
    },
  ];

  const chinaZSteps = [
    {
      step: 'Step 01',
      title: 'Category A / B Eligibility & Employer Audit',
      time: 'Week 1',
      desc: 'Verify Bachelor’s/Master’s degree, 2+ years work experience letters, and authentic Chinese employer sponsorship credentials.',
      bullets: ['Points calculation (60+ / 85+)', 'Employer license check'],
    },
    {
      step: 'Step 02',
      title: 'HEC, MOFA & Apostille / Legalization',
      time: 'Week 1 - 3',
      desc: 'Complete Pakistan legalization of your degree, experience records, and Police Character Certificate required by Chinese labor bureaus.',
      bullets: ['Degree & Police Clearance Apostille', 'Medical examination'],
    },
    {
      step: 'Step 03',
      title: 'Notification Letter of Foreigner’s Work Permit',
      time: 'Week 3 - 5',
      desc: 'Your Chinese employer submits legalized files to obtain the official Work Permit Notification Letter.',
      bullets: ['Official e-Work Permit Notice', 'Signed employment contract'],
    },
    {
      step: 'Step 04',
      title: 'Embassy Z-Visa & 30-Day Residence Permit',
      time: 'Week 6 - 8',
      desc: 'Apply for Z-Visa in Pakistan, fly to China, and convert to your Work Permit Card & Residence Permit within 30 days of arrival.',
      bullets: ['Z-Visa stamping in Pakistan', '30-day Residence Permit guide'],
    },
  ];

  const italyDSteps = [
    {
      step: 'Step 01',
      title: 'University Shortlisting & 2027 Applications',
      time: 'Nov 2026 – Mar 2027',
      desc: 'Apply to top Italian public universities (Sapienza, PoliMi, Bologna, Padova, PoliTo, Pisa) for English-taught BS, MS, or PhD programs.',
      bullets: ['SOP & Europass CV crafting', 'TOLC / IYT / Merit grant filing'],
    },
    {
      step: 'Step 02',
      title: 'Universitaly Pre-Enrollment & CIMEA / DOV',
      time: 'Apr – Jul 2027',
      desc: 'Lock your admission on the mandatory Italian Ministry Universitaly portal and complete CIMEA or Declaration of Value (DOV) degree equivalence.',
      bullets: ['Universitaly validation', 'IBCC / HEC / MOFA / Apostille'],
    },
    {
      step: 'Step 03',
      title: 'DSU Regional Scholarship (ISEE Parificato)',
      time: 'Jun – Aug 2027',
      desc: 'Submit translated & Apostilled FRC, family income, property & bank certificates for 100% tuition waiver + €6,000–€7,500/yr living grant.',
      bullets: ['DSU regional portals', 'MAECI / IYT / Excellence tracking'],
    },
    {
      step: 'Step 04',
      title: 'Italian Embassy Type-D Study Visa (Study Only)',
      time: 'Jul – Sep 2027',
      desc: 'Prepare complete Type-D Study Visa dossier, accommodation confirmation, health insurance, and financial sponsorship proof (No Work Permit services).',
      bullets: ['Type-D Study Visa filing', 'Pre-departure & Codice Fiscale guide'],
    },
  ];

  const steps = activeTab === 'CHINA_X1' ? chinaX1Steps : activeTab === 'CHINA_Z' ? chinaZSteps : italyDSteps;

  return (
    <div className="py-12 bg-[#05070B] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
          <Link to="/" className="hover:text-red-400">Home</Link>
          <span>/</span>
          <span className="text-white font-semibold">2027 Admission & Visa Blueprints (China & Italy)</span>
        </div>

        {/* Hero */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/50 border border-red-500/30 text-red-300 text-xs font-bold mb-3 shadow-ruby-subtle">
            <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
            <span>Complete 2027 Procedural Transparency</span>
          </div>
          <h1 className="brand-font text-3xl sm:text-5xl font-extrabold text-white mb-4">
            CHINA & ITALY VISA BLUEPRINTS (2027)
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Switch between our three official 2027 visa workflows: China Study Visa (X1), China Work Permit Consultancy (Z Visa), and Italy Study Visa & Scholarships (Type-D).
          </p>
        </div>

        {/* Interactive 3-Tab Switcher */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {[
            { id: 'CHINA_X1', label: 'China X1 Student Visa (Language / BS / MBBS / MS / PhD)' },
            { id: 'CHINA_Z', label: 'China Z Work Visa (Work Permit Consultancy)' },
            { id: 'ITALY_D', label: 'Italy Type-D Study Visa & DSU Scholarships (Study Only)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as 'CHINA_X1' | 'CHINA_Z' | 'ITALY_D')}
              className={`px-5 py-3 rounded-xl text-xs font-bold border transition-all ${
                activeTab === tab.id
                  ? tab.id === 'ITALY_D'
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg'
                    : 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-400 shadow-lg'
                  : 'bg-[#0B0F17] text-slate-300 border-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Chronological Steps */}
        <div className="space-y-6 mb-16">
          {steps.map((item, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 hover:border-red-500/30 transition-all shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-black px-3 py-1 rounded-lg text-white shadow-md ${
                      activeTab === 'ITALY_D' ? 'bg-emerald-600' : 'bg-red-600'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                </div>
                <span className="text-xs font-bold text-slate-200 bg-white/[0.06] px-3 py-1 rounded-full border border-white/10 self-start sm:self-auto">
                  {item.time}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{item.desc}</p>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                {item.bullets.map((b, i) => (
                  <span key={i} className="text-[11px] text-slate-300 flex items-center gap-1.5 bg-[#111622] px-3 py-1 rounded-lg border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{b}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0B0F17] via-[#141B28] to-[#0B0F17] border border-white/10 shadow-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 mb-2">
            <Sparkles className="w-4 h-4" />
            <span>2027 Intake Seats Open</span>
          </div>
          <h2 className="brand-font text-2xl sm:text-3xl font-extrabold text-white mb-3">
            READY TO START YOUR APPLICATION FOR MARCH OR FALL 2027?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mb-8">
            Admissions and scholarship windows for 2027 close early. Lock your seat or scholarship evaluation today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/apply"
              className="px-8 py-4 bg-gradient-to-r from-red-600 via-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold rounded-xl text-xs sm:text-sm shadow-xl shadow-red-900/40 hover:shadow-ruby-glow transition-all"
            >
              <span>Apply Online in 60 Seconds</span>
            </Link>
            <a
              href={buildWhatsAppHref('Assalam-o-Alaikum Humayl Team, I want to start my 2027 visa process')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#111622] hover:bg-[#161D2C] text-slate-200 hover:text-white font-semibold rounded-xl text-xs sm:text-sm border border-white/10 transition-all"
            >
              Consult Visa Counselor on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
