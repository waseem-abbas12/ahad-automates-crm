import React from 'react';
import { Sparkles, Globe2, ShieldCheck, Zap, GraduationCap } from 'lucide-react';
import { MarqueeTrack } from './MotionPrimitives';
import { useRouter } from '../context/RouterContext';

const DESTINATION_TICKER = [
  { flag: 'IT', label: 'ITALY STUDY', detail: '$1,000 • No IELTS • DSU €7,200/yr (~₦11.5M)', target: '#global-countries', color: 'text-emerald-300 border-emerald-500/35 bg-emerald-950/40' },
  { flag: 'IT', label: 'MBBS IN ITALY', detail: '$2,500 Installments • IMAT 2027 • 6 Yrs English', target: '/italy/mbbs', color: 'text-emerald-200 border-emerald-400/40 bg-emerald-900/30' },
  { flag: 'CN', label: 'CHINA FUNDED', detail: '$1,500 • Free Tuition + Hostel + 3,500 RMB Stipend', target: '/china', color: 'text-red-300 border-red-500/35 bg-red-950/40' },
  { flag: 'MY', label: 'MALAYSIA', detail: '$1,000 • 99% Visa • No IELTS • Fastest 3–4 Weeks', target: '#global-countries', color: 'text-amber-300 border-amber-500/35 bg-amber-950/40' },
  { flag: 'CY', label: 'CYPRUS (EUROPE)', detail: '$1,000 • Europe Visa • 50% Marks • Part-Time Work', target: '#global-countries', color: 'text-sky-300 border-sky-500/35 bg-sky-950/40' },
  { flag: 'US', label: 'USA STUDY', detail: '$1,000 • Top Universities • 1–3 Yrs OPT Work', target: '#global-countries', color: 'text-violet-300 border-violet-500/35 bg-violet-950/40' },
  { flag: 'UK', label: 'UK STUDY', detail: '$1,000 • 1-Yr Masters • 2 Yrs PSW + Family', target: '#global-countries', color: 'text-rose-300 border-rose-500/35 bg-rose-950/40' },
  { flag: 'NZ', label: 'NEW ZEALAND', detail: '$1,000 • 3 Yrs Work Visa + Direct PR Path', target: '#global-countries', color: 'text-teal-300 border-teal-500/35 bg-teal-950/40' },
];

const UNIVERSITY_TICKER = [
  'University of Milan (MBBS Italy)',
  'Sapienza University of Rome',
  'University of Bologna (UNIBO)',
  'University of Turin',
  'University of Pavia',
  'University of Naples',
  'Politecnico di Milano (PoliMi)',
  'Zhejiang University (World #44)',
  'Zhengzhou University (MBBS)',
  'Harbin Institute of Technology',
  'Xi’an Jiaotong University (CSC)',
  'Shihezi University School of Medicine',
  'WAEC / NECO & Pakistani Inter Welcome',
  'Safe 3-Part Installment Plan ($500 Start)',
];

export const GlobalMarqueeBanner: React.FC = () => {
  const { navigate } = useRouter();

  const handleTickerClick = (target: string) => {
    if (target.startsWith('#')) {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate(target);
  };

  return (
    <div className="bg-[#04060A] border-y border-white/[0.08] py-3.5 space-y-2.5 relative overflow-hidden">
      {/* Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#04060A] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#04060A] to-transparent z-10" />

      {/* Row 1: 7 Countries + Packages */}
      <MarqueeTrack speed="normal">
        {DESTINATION_TICKER.map((item, idx) => (
          <button
            key={`${item.label}-${idx}`}
            type="button"
            onClick={() => handleTickerClick(item.target)}
            className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-transform hover:scale-[1.03] whitespace-nowrap ${item.color}`}
          >
            <span className="px-1.5 py-0.5 rounded bg-black/40 text-[10px] font-black tracking-wider">
              {item.flag}
            </span>
            <span className="font-bold text-white">{item.label}</span>
            <span className="text-[11px] opacity-90">{item.detail}</span>
            <Zap className="w-3 h-3 opacity-75" />
          </button>
        ))}
      </MarqueeTrack>

      {/* Row 2: Partner Universities & Trust Highlights */}
      <MarqueeTrack speed="reverse">
        {UNIVERSITY_TICKER.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[11px] font-medium text-slate-300 whitespace-nowrap"
          >
            {idx % 3 === 0 ? (
              <GraduationCap className="w-3.5 h-3.5 text-red-400" />
            ) : idx % 3 === 1 ? (
              <Globe2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            )}
            <span>{label}</span>
            <Sparkles className="w-2.5 h-2.5 text-slate-500" />
          </div>
        ))}
      </MarqueeTrack>
    </div>
  );
};
