import { useEffect, useState } from 'react';
import { AppView } from './data/restaurant';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

function getInitialView(): AppView {
  if (typeof window !== 'undefined' && window.location.hash === '#menu') {
    return 'menu';
  }
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>(getInitialView);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(window.location.hash === '#menu' ? 'menu' : 'home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    const targetHash = view === 'menu' ? '#menu' : '#home';
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#12110F] text-[#F5F0E6] pt-7">
      <Navbar activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeView === 'home' ? (
          <HomeView onNavigate={handleNavigate} />
        ) : (
          <MenuView />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingWhatsApp />
    </div>
  );
}
