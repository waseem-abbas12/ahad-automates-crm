import React, { createContext, useContext, useState, useEffect } from 'react';

export type CountryId = 'china' | 'italy';

export interface ApplyPrefill {
  country: CountryId;
  programTitle: string;
}

interface RouterContextType {
  currentPath: string;
  navigate: (path: string) => void;
  selectedCountry: CountryId;
  setSelectedCountry: (country: CountryId) => void;
  applyPrefill: ApplyPrefill | null;
  setApplyPrefill: (prefill: ApplyPrefill | null) => void;
}

const RouterContext = createContext<RouterContextType>({
  currentPath: '/',
  navigate: () => {},
  selectedCountry: 'china',
  setSelectedCountry: () => {},
  applyPrefill: null,
  setApplyPrefill: () => {},
});

export const useRouter = () => useContext(RouterContext);

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Humayl Consultants SMC (Pvt) Limited — 2027 China & Italy Admissions | Scholarships & Z-Visa',
  '/china': 'Study in China 2027 — Language, BS/MBBS, MS, PhD & Z-Visa | Humayl Consultants',
  '/china/language-course': 'Chinese Language Course 2027 (After Matric) | Humayl Consultants',
  '/china/bs-mbbs': 'BS & MBBS in China 2027 (PM&DC Recognized) | Humayl Consultants',
  '/china/ms': 'MS in China 2027 & CSC Scholarships | Humayl Consultants',
  '/china/phd': 'PhD in China 2027 Fellowships | Humayl Consultants',
  '/china/work-permit-z-visa': 'China Work Permit (Z-Visa) Consultancy 2027 | Humayl Consultants',
  '/italy': 'Study in Italy 2027 — DSU, MAECI & Study Visa | Humayl Consultants',
  '/italy/mbbs': 'MBBS in Italy 2027 (IMAT + DSU Scholarship) | Humayl Consultants',
  '/italy/bs': 'Bachelor’s (BS) in Italy 2027 & DSU Scholarships | Humayl Consultants',
  '/italy/ms': 'Master’s (MS) in Italy 2027 & MAECI/IYT | Humayl Consultants',
  '/italy/phd': 'Funded PhD in Italy 2027 | Humayl Consultants',
  '/italy/scholarships': 'Italy 2027 Scholarships (DSU, MAECI, IYT) | Humayl Consultants',
  '/mbbs-in-china': 'MBBS in China 2027 (100% English, PM&DC Listed) | Humayl Consultants',
  '/programs': '2027 China & Italy University Directory | Humayl Consultants',
  '/scholarships': '2027 China CSC & Italy DSU Scholarships | Humayl Consultants',
  '/admission-process': '2027 Visa & Admission Guide (China & Italy) | Humayl Consultants',
  '/life-in-china': 'Halal Food, Hostels & Safety in China | Humayl Consultants',
  '/career-licensing': 'PM&DC NLE Licensing & Career Mentorship | Humayl Consultants',
  '/about-us': 'About Humayl Consultants SMC (Pvt) Limited',
  '/contact': 'Contact Lahore & Islamabad Offices (+92 304 5797955) | Humayl Consultants',
  '/apply': 'Apply Online 2027 — China & Italy Admissions | Humayl Consultants',
};

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');
  const [selectedCountry, setSelectedCountry] = useState<CountryId>('china');
  const [applyPrefill, setApplyPrefill] = useState<ApplyPrefill | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const normalizedPath = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');
    document.title = ROUTE_TITLES[normalizedPath] || ROUTE_TITLES['/'];
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://humaylconsultants.com${normalizedPath}`);
    }
  }, [currentPath]);

  const navigate = (path: string) => {
    if (path === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <RouterContext.Provider
      value={{
        currentPath,
        navigate,
        selectedCountry,
        setSelectedCountry,
        applyPrefill,
        setApplyPrefill,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export const Link: React.FC<{
  to: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}> = ({ to, className, children, onClick }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) onClick();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};
