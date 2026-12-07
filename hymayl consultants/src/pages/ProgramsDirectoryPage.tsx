import React, { useState } from 'react';
import { ALL_UNIVERSITIES, EUR_TO_PKR_RATE, RMB_TO_PKR_RATE } from '../data/universities';
import { Search, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { buildWhatsAppHref } from '../config/contact';

export const ProgramsDirectoryPage: React.FC = () => {
  const [countryFilter, setCountryFilter] = useState<'ALL' | 'china' | 'italy'>('ALL');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');
  const [currency, setCurrency] = useState<'PKR' | 'FOREIGN'>('PKR');

  const filtered = ALL_UNIVERSITIES.filter((u) => {
    const univCountry = u.country || 'china';
    if (countryFilter !== 'ALL' && univCountry !== countryFilter) return false;
    if (activeCategory !== 'ALL' && u.category !== activeCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q) ||
        u.province.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const categories =
    countryFilter === 'italy'
      ? [
          { id: 'ALL', label: 'All Italy Universities' },
          { id: 'ITALY_BS', label: 'Italy BS (DSU)' },
          { id: 'ITALY_MS', label: 'Italy MS (MAECI / IYT)' },
          { id: 'ITALY_PHD', label: 'Italy PhD' },
        ]
      : countryFilter === 'china'
      ? [
          { id: 'ALL', label: 'All China Universities' },
          { id: 'MBBS', label: 'MBBS (English)' },
          { id: 'BDS', label: 'BDS Dentistry' },
          { id: 'TECH_ENGINEERING', label: 'AI, CS & BS Eng' },
          { id: 'SCHOLARSHIP_POSTGRAD', label: 'CSC MS / PhD' },
        ]
      : [
          { id: 'ALL', label: 'All Programs' },
          { id: 'MBBS', label: 'China MBBS' },
          { id: 'TECH_ENGINEERING', label: 'China BS / Tech' },
          { id: 'SCHOLARSHIP_POSTGRAD', label: 'China CSC MS/PhD' },
          { id: 'ITALY_BS', label: 'Italy BS' },
          { id: 'ITALY_MS', label: 'Italy MS' },
          { id: 'ITALY_PHD', label: 'Italy PhD' },
        ];

  return (
    <div className="py-12 bg-[#05070B] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
          <Link to="/" className="hover:text-red-400">Home</Link>
          <span>/</span>
          <span className="text-white font-semibold">China & Italy Universities Directory (2027)</span>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/50 border border-red-500/30 text-red-300 text-xs font-bold mb-3 shadow-ruby-subtle">
              <Building2 className="w-3.5 h-3.5 text-red-400" />
              <span>Complete 2027 Gazette & Public University Directory</span>
            </div>
            <h1 className="brand-font text-3xl sm:text-5xl font-extrabold text-white mb-3">
              CHINA & ITALY UNIVERSITY DIRECTORY
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Browse accredited Chinese Medical, Dental, BS Engineering & CSC Postgraduate universities alongside Italy’s premier public universities for 2027 DSU, MAECI & IYT scholarship targets.
            </p>
          </div>

          {/* Country Filter Pills */}
          <div className="flex items-center gap-1.5 bg-[#0B0F17] p-1.5 rounded-2xl border border-white/10 self-start md:self-auto">
            {[
              { id: 'ALL', label: 'All (China & Italy)' },
              { id: 'china', label: 'China' },
              { id: 'italy', label: 'Italy (Study Visa)' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCountryFilter(c.id as 'ALL' | 'china' | 'italy');
                  setActiveCategory('ALL');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  countryFilter === c.id
                    ? c.id === 'italy'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-red-600 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#0B0F17] p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/10 mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  activeCategory === tab.id
                    ? 'border-red-500 bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-900/40'
                    : 'border-white/[0.08] bg-[#111622] text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search university or city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#111622] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500 shadow-inner"
              />
            </div>

            <div className="flex items-center gap-1 bg-[#111622] p-1 rounded-xl border border-white/10 flex-shrink-0">
              <button
                type="button"
                onClick={() => setCurrency('PKR')}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${currency === 'PKR' ? 'bg-red-600 text-white' : 'text-slate-400'}`}
              >
                PKR
              </button>
              <button
                type="button"
                onClick={() => setCurrency('FOREIGN')}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${currency === 'FOREIGN' ? 'bg-red-600 text-white' : 'text-slate-400'}`}
              >
                RMB / EUR
              </button>
            </div>
          </div>
        </div>

        {/* Universities List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((univ) => {
            const isItaly = univ.country === 'italy';
            const tuitionPKR = isItaly
              ? Math.round((univ.tuitionFeeEUR || 0) * EUR_TO_PKR_RATE)
              : Math.round(univ.tuitionFeeRMB * RMB_TO_PKR_RATE);

            const feeLabel = isItaly
              ? currency === 'PKR'
                ? `₨ ${(tuitionPKR / 100000).toFixed(2)} Lakhs (Waivable w/ DSU)`
                : `€${(univ.tuitionFeeEUR || 0).toLocaleString()} EUR`
              : currency === 'PKR'
              ? univ.tuitionFeeRMB === 0
                ? '100% CSC Covered'
                : `₨ ${(tuitionPKR / 100000).toFixed(2)} Lakhs`
              : univ.tuitionFeeRMB === 0
              ? '100% Funded'
              : `¥${univ.tuitionFeeRMB.toLocaleString()} RMB`;

            return (
              <div
                key={univ.id}
                className={`rounded-3xl bg-[#0B0F17] border border-white/[0.08] transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:shadow-2xl ${
                  isItaly
                    ? 'hover:border-emerald-500/40 hover:shadow-emerald-950/30'
                    : 'hover:border-red-500/40 hover:shadow-red-950/30'
                }`}
              >
                <Link to={`/university/${univ.id}`} className="block relative h-48 overflow-hidden">
                  <img
                    src={univ.image}
                    alt={univ.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/30 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg text-white shadow-md ${
                        isItaly ? 'bg-emerald-600' : 'bg-red-600'
                      }`}
                    >
                      {isItaly ? 'Italy • Study Visa' : 'China'}
                    </span>
                    {univ.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-black/70 text-white border border-white/20 backdrop-blur-sm">
                        {univ.badge}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 text-xs text-slate-200 flex items-center gap-1 font-medium">
                    <MapPin className={`w-3.5 h-3.5 ${isItaly ? 'text-emerald-400' : 'text-red-400'}`} />
                    <span>{univ.city}, {univ.province}</span>
                  </div>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-medium text-slate-400 mb-1">{univ.chineseName}</div>
                    <Link
                      to={`/university/${univ.id}`}
                      className={`text-base font-bold text-white transition-colors mb-2 block leading-snug ${
                        isItaly ? 'group-hover:text-emerald-400' : 'group-hover:text-red-400'
                      }`}
                    >
                      {univ.name}
                    </Link>
                    <div className="text-xs text-slate-400 mb-4">{univ.ranking}</div>

                    <ul className="space-y-1.5 text-xs text-slate-300 mb-6">
                      {univ.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${
                              isItaly ? 'text-emerald-400' : 'text-red-500'
                            }`}
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08]">
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <span className="text-xs text-slate-400">Baseline Tuition:</span>
                      <span className="text-xs sm:text-sm font-black text-white text-right">{feeLabel}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/university/${univ.id}`}
                        className="flex-1 py-2.5 text-center bg-[#111622] hover:bg-[#161D2C] text-white text-xs font-semibold rounded-xl transition-colors border border-white/10"
                      >
                        Profile
                      </Link>
                      <a
                        href={buildWhatsAppHref(`Assalam-o-Alaikum, I want to apply for ${univ.name} (2027 Intake)`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 py-2.5 text-center text-white text-xs font-bold rounded-xl transition-all shadow-md ${
                          isItaly
                            ? 'bg-emerald-600 hover:bg-emerald-500'
                            : 'bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600'
                        }`}
                      >
                        Apply Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
