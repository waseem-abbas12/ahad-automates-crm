import React from 'react';
import { ArrowRight, Award, Calendar, CheckCircle2, GraduationCap, MapPin, Microscope, Sparkles } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { TrackPageShell } from '../../components/TrackPageShell';
import { ITALY_UNIVERSITIES } from '../../data/universities';

export const ItalyHubPage: React.FC = () => {
  const italyTracks = [
    {
      path: '/italy/bs',
      title: 'BS / Bachelor’s in Italy',
      tag: '3 Years • DSU Target',
      icon: GraduationCap,
      summary: 'English-taught Bachelor’s programs at Italian public universities paired with DSU Regional Scholarships (tuition waiver + €6,000–€7,500/yr).',
      metric: 'Study Visa Only',
    },
    {
      path: '/italy/ms',
      title: 'MS / Master’s in Italy',
      tag: '2 Years • DSU + MAECI + IYT',
      icon: Award,
      summary: 'Laurea Magistrale degrees in AI, Data Science, Engineering & Business targeting DSU, MAECI (€900/mo), and IYT (€1,000/mo).',
      metric: 'Study Visa Only',
    },
    {
      path: '/italy/phd',
      title: 'PhD in Italy',
      tag: '3 Years • €16,243+/yr',
      icon: Microscope,
      summary: 'Funded Doctoral research positions across Italian public universities with ministerial fellowships, zero tuition & mobility grants.',
      metric: 'Study Visa Only',
    },
    {
      path: '/italy/scholarships',
      title: 'Italy 2027 Scholarships Target Hub',
      tag: 'DSU + MAECI + IYT',
      icon: Sparkles,
      summary: 'Complete 2027 roadmap: ISEE Parificato family income prep, CIMEA/DOV verification, Universitaly pre-enrollment & Type-D Study Visa.',
      metric: 'Full Funding Strategy',
    },
  ];

  return (
    <TrackPageShell
      country="italy"
      activeSlug="hub"
      badge="Italy 2027 Portal • Study Visa & Scholarships Only"
      title="STUDY IN ITALY ON"
      accentTitle="2027 SCHOLARSHIPS"
      subtitle="Target Italy's world-ranked public universities with 100% English-medium BS, MS, and PhD degrees backed by DSU Regional Scholarships, MAECI, and Invest Your Talent in Italy. Strictly Study Visa & Scholarships — no work permit services."
      programForApply="Italy 2027 Study Visa & Scholarships"
    >
      {/* 4 Dedicated Italy Tracks */}
      <div className="mb-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="brand-font text-2xl sm:text-3xl font-extrabold text-white">
              ITALY 2027 STUDY VISA & SCHOLARSHIP TRACKS
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Open any page below for full scholarship amounts, university lists, and 2027 deadlines.
            </p>
          </div>
          <Link
            to="/programs"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300"
          >
            <span>Browse Italian Universities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {italyTracks.map((t) => {
            const Icon = t.icon;
            return (
              <Link
                key={t.path}
                to={t.path}
                className="p-6 rounded-3xl bg-[#0B0F17] border border-white/10 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl hover:shadow-emerald-950/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-950/70 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-950/70 text-emerald-300 border border-emerald-500/30">
                      {t.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors mb-2">
                    {t.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{t.summary}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-bold">
                  <span className="text-amber-300">{t.metric}</span>
                  <span className="text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Open Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 2027 Italy Intake Timeline */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F17] border border-white/10 mb-14">
        <h2 className="brand-font text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" />
          <span>2027 Italy Study Visa & Scholarship Timeline</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { window: 'Nov 2026 – Mar 2027', title: 'University Applications', desc: 'Apply to 3–5 Italian public universities (PoliMi, Sapienza, Bologna, Padova, PoliTo, Pisa).' },
            { window: 'Feb – May 2027', title: 'MAECI, IYT & Merit Grants', desc: 'Submit Italian Ministry of Foreign Affairs & university excellence scholarship files.' },
            { window: 'Jun – Aug 2027', title: 'DSU & Universitaly', desc: 'Complete Universitaly pre-enrollment, CIMEA/DOV attestation & DSU ISEE Parificato.' },
            { window: 'Jul – Sep 2027', title: 'Type-D Study Visa', desc: 'Italian Embassy Study Visa submission and September 2027 arrival.' },
          ].map((c, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#111622] border border-white/[0.08]">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                {c.window}
              </span>
              <h3 className="text-sm font-bold text-white mt-3 mb-1.5">{c.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Top Italian Public Universities Preview */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="brand-font text-xl sm:text-2xl font-bold text-white">
            Featured Italian Public Universities (2027)
          </h2>
          <Link to="/programs" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
            <span>All Universities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ITALY_UNIVERSITIES.slice(0, 3).map((u) => (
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
              <div className="text-[11px] font-semibold text-emerald-300 flex items-center justify-between pt-3 border-t border-white/10">
                <span className="truncate pr-2">{u.scholarshipCoverage}</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </TrackPageShell>
  );
};
