import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DiscoverySection } from './components/DiscoverySection';
import { DiscoveryTabSection } from './components/DiscoveryTabSection';
import { AppointmentSwapSection } from './components/AppointmentSwapSection';
import { ValueProposition } from './components/ValueProposition';
import { Footer } from './components/Footer';
import { BusinessLanding } from './components/BusinessLanding';
import { GlobalPreferencesSection } from './components/GlobalPreferencesSection';
import { DashboardFernando } from './components/DashboardFernando';
import { DashboardSebastian } from './components/DashboardSebastian';

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<'home' | 'business' | 'dashboard-fernando' | 'dashboard-sebastian'>('home');

  const handleBusinessLogin = (email: string) => {
    // Route to the correct dashboard based on email
    if (email === 'fernandojoseerazo@gmail.com') {
      setCurrentPage('dashboard-fernando');
    } else if (email === 'sebastianduran68@gmail.com') {
      setCurrentPage('dashboard-sebastian');
    }
  };

  // If we're on a dashboard, render it full screen
  if (currentPage === 'dashboard-fernando') {
    return <DashboardFernando />;
  }

  if (currentPage === 'dashboard-sebastian') {
    return <DashboardSebastian />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} onBusinessLogin={handleBusinessLogin} />
      <main>
        {currentPage === 'home' ? (
          <>
            <HeroSection />
            <DiscoverySection />
            <DiscoveryTabSection />
            <AppointmentSwapSection />
            <GlobalPreferencesSection />
            <ValueProposition />
          </>
        ) : (
          <BusinessLanding onBusinessLogin={handleBusinessLogin} />
        )}
      </main>
      
      <Footer />
    </div>
  );
}
