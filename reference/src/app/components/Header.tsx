import React from 'react';
import { Button } from './ui/button';
import { ThemeToggle } from './ThemeToggle';
import { AuthModal } from './AuthModal';

interface HeaderProps {
  onNavigate: (page: 'home' | 'business') => void;
  currentPage: 'home' | 'business';
  onBusinessLogin?: (email: string) => void;
}

export function Header({ onNavigate, currentPage, onBusinessLogin }: HeaderProps) {
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
  const [authModalIsBusiness, setAuthModalIsBusiness] = React.useState(false);

  const handleLoginClick = () => {
    setAuthModalIsBusiness(currentPage === 'business');
    setIsAuthModalOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="text-4xl tracking-tight"
          >
            <span className="font-semibold">skovery</span>
            <span className="text-5xl font-bold text-sky-500">.</span>
          </button>
          
          <div className="flex items-center gap-3">
            <ThemeToggle />
            
            <Button 
              onClick={() => onNavigate(currentPage === 'business' ? 'home' : 'business')}
              className="rounded-full px-6 bg-black hover:bg-sky-400 text-white dark:bg-white dark:text-black dark:hover:bg-sky-400 dark:hover:text-white border-2 border-transparent transition-all"
            >
              {currentPage === 'business' ? 'For Customers' : 'For Businesses'}
            </Button>
          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        initialMode="signin"
        isBusiness={authModalIsBusiness}
        onBusinessLogin={onBusinessLogin}
      />
    </>
  );
}