import { RouterProvider, useRouter } from './context/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

import { HomePage } from './pages/HomePage';
import { MbbsChinaPage } from './pages/MbbsChinaPage';
import { ProgramsDirectoryPage } from './pages/ProgramsDirectoryPage';
import { UniversityDetailPage } from './pages/UniversityDetailPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { AdmissionProcessPage } from './pages/AdmissionProcessPage';
import { LifeInChinaPage } from './pages/LifeInChinaPage';
import { CareerLicensingPage } from './pages/CareerLicensingPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactPage } from './pages/ContactPage';
import { ApplyOnlinePage } from './pages/ApplyOnlinePage';

import { ChinaHubPage } from './pages/china/ChinaHubPage';
import { ChinaLanguagePage } from './pages/china/ChinaLanguagePage';
import { ChinaBsMbbsPage } from './pages/china/ChinaBsMbbsPage';
import { ChinaMsPage } from './pages/china/ChinaMsPage';
import { ChinaPhdPage } from './pages/china/ChinaPhdPage';
import { ChinaZVisaPage } from './pages/china/ChinaZVisaPage';

import { ItalyHubPage } from './pages/italy/ItalyHubPage';
import { ItalyBsPage } from './pages/italy/ItalyBsPage';
import { ItalyMsPage } from './pages/italy/ItalyMsPage';
import { ItalyPhdPage } from './pages/italy/ItalyPhdPage';
import { ItalyScholarshipsPage } from './pages/italy/ItalyScholarshipsPage';
import { MbbsItalyPage } from './pages/italy/MbbsItalyPage';

function AppContent() {
  const { currentPath } = useRouter();

  // Dynamic route matcher for /university/:id
  if (currentPath.startsWith('/university/')) {
    const universityId = currentPath.replace('/university/', '');
    return (
      <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col font-sans">
        <Header />
        <main className="flex-grow">
          <UniversityDetailPage universityId={universityId} />
        </main>
        <Footer />
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPath) {
      // Dedicated China 2027 Pages
      case '/china':
        return <ChinaHubPage />;
      case '/china/language-course':
      case '/pathway/china/language-course':
        return <ChinaLanguagePage />;
      case '/china/bs-mbbs':
      case '/pathway/china/bs-mbbs':
        return <ChinaBsMbbsPage />;
      case '/china/ms':
      case '/pathway/china/ms':
        return <ChinaMsPage />;
      case '/china/phd':
      case '/pathway/china/phd':
        return <ChinaPhdPage />;
      case '/china/work-permit-z-visa':
      case '/pathway/china/work-permit-z-visa':
        return <ChinaZVisaPage />;

      // Dedicated Italy 2027 Pages (Study Visa Only)
      case '/italy':
        return <ItalyHubPage />;
      case '/italy/mbbs':
      case '/pathway/italy/mbbs':
        return <MbbsItalyPage />;
      case '/italy/bs':
      case '/pathway/italy/bs':
        return <ItalyBsPage />;
      case '/italy/ms':
      case '/pathway/italy/ms':
        return <ItalyMsPage />;
      case '/italy/phd':
      case '/pathway/italy/phd':
        return <ItalyPhdPage />;
      case '/italy/scholarships':
      case '/pathway/italy/scholarships':
        return <ItalyScholarshipsPage />;

      // Core Platform Pages
      case '/mbbs-in-china':
        return <MbbsChinaPage />;
      case '/programs':
        return <ProgramsDirectoryPage />;
      case '/scholarships':
        return <ScholarshipsPage />;
      case '/admission-process':
        return <AdmissionProcessPage />;
      case '/life-in-china':
        return <LifeInChinaPage />;
      case '/career-licensing':
        return <CareerLicensingPage />;
      case '/about-us':
        return <AboutUsPage />;
      case '/contact':
        return <ContactPage />;
      case '/apply':
        return <ApplyOnlinePage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}

export default App;
