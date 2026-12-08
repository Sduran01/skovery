import React from 'react';
import { SearchBar } from './SearchBar';
import { QuickCategories } from './QuickCategories';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-background pointer-events-none" />
      
      <div className="container mx-auto px-6 py-24 md:py-32 relative">
        {/* Central Content */}
        <div className="relative max-w-5xl mx-auto">
          {/* Hero Quote */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tight mb-4">
              <span className="text-foreground">Stop Searching.</span><br />
              <span className="text-sky-400">Start Booking.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Your next great professional is a <span className="font-bold">skovery</span> away.
            </p>
          </div>
          
          {/* Search Interface */}
          <SearchBar />
          
          {/* Quick Categories */}
          <QuickCategories />
        </div>
      </div>
      
      {/* Bottom fade removed for consistency */}
    </section>
  );
}