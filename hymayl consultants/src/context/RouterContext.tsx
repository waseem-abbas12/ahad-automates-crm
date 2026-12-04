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
