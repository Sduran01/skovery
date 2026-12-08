import React from 'react';
import { ArrowRight } from 'lucide-react';

export function GlobalPreferencesSection() {
  const [currentPhrase, setCurrentPhrase] = React.useState('');
  const [phraseIndex, setPhraseIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);
  
  const phrases = ['Be heard', 'Be seen', 'Be respected', 'Be valued', 'Be yourself'];
  
  React.useEffect(() => {
    const currentFullPhrase = phrases[phraseIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        if (currentPhrase.length < currentFullPhrase.length) {
          setCurrentPhrase(currentFullPhrase.slice(0, currentPhrase.length + 1));
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting
        if (currentPhrase.length > 0) {
          setCurrentPhrase(currentPhrase.slice(0, -1));
        } else {
          // Finished deleting, move to next phrase
          setIsDeleting(false);
          setPhraseIndex((phraseIndex + 1) % phrases.length);
        }
      }
    }, isDeleting ? 50 : 100);
    
    return () => clearTimeout(timeout);
  }, [currentPhrase, phraseIndex, isDeleting]);

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Subtle Background Effects */}
      <div className="absolute inset-0 bg-sky-400/5" />
      
      <div className="container mx-auto px-6 relative">
        {/* Section Header - More Compact */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl tracking-tight mb-4">
            Say it once. <span className="text-sky-400 inline-block min-w-[280px] md:min-w-[320px] text-left">
              {currentPhrase}
              <span className="animate-pulse">|</span>
            </span> everywhere.
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Set your accessibility needs and preferences in your profile just once. Our AI ensures every provider you book with knows exactly how to make you comfortable before you arrive—so you never have to repeat yourself.
          </p>
        </div>

        {/* Compact Vertical Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-sky-400 transform -translate-x-1/2 hidden md:block" />

            {/* Timeline Items */}
            <div className="space-y-8">
              
              {/* Step 1: Your Profile - Left Side */}
              <div className="relative md:grid md:grid-cols-2 md:gap-8 items-center">
                {/* Content - Left on Desktop */}
                <div className="md:text-right">
                  <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <div className="absolute inset-0 bg-sky-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative">
                      {/* Header */}
                      <div className="flex items-center gap-2 mb-3 md:justify-end">
                        <img 
                          src="https://images.unsplash.com/photo-1683815251677-8df20f826622?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwZXJzb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjczNDIyNDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                          alt="User"
                          className="w-8 h-8 rounded-lg object-cover border border-border"
                        />
                        <h3 className="text-lg text-foreground">Your Profile</h3>
                      </div>

                      {/* Content */}
                      <div className="bg-muted/50 rounded-xl p-3 border border-border">
                        <p className="text-sm text-foreground leading-relaxed md:text-right">
                          I get anxious in loud spots, so I prefer a silent appointment. Also, please guide me to the chair as I am visually impaired.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step Circle */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-sky-400 flex items-center justify-center text-white shadow-lg z-10">
                    <span className="text-sm">1</span>
                  </div>
                </div>

                {/* Empty space for right column */}
                <div className="hidden md:block" />
              </div>

              {/* Step 2: AI Magic - Right Side */}
              <div className="relative md:grid md:grid-cols-2 md:gap-8 items-center">
                {/* Empty space for left column */}
                <div className="hidden md:block" />

                {/* Step Circle */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-sky-400 flex items-center justify-center text-white shadow-lg z-10">
                    <span className="text-sm">2</span>
                  </div>
                </div>

                {/* Content - Right on Desktop */}
                <div>
                  <div className="bg-sky-400/10 backdrop-blur-sm rounded-2xl p-6 border border-sky-400/30 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="text-center">
                      <h3 className="text-lg text-foreground mb-2">AI Shares Automatically</h3>
                      <p className="text-sm text-muted-foreground">
                        Translates your needs into clear, actionable tags and shares them with every provider you book
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Booking Confirmation - Left Side */}
              <div className="relative md:grid md:grid-cols-2 md:gap-8 items-center">
                {/* Content - Left on Desktop */}
                <div className="md:text-right">
                  <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <div className="absolute inset-0 bg-sky-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative">
                      {/* Header */}
                      <div className="mb-3">
                        <h3 className="text-lg text-foreground">New Booking</h3>
                      </div>

                      {/* Booking Details */}
                      <div className="bg-muted/50 rounded-xl p-4 border border-border">
                        <div className="flex items-center gap-3 mb-3">
                          <img 
                            src="https://images.unsplash.com/photo-1638474368314-59198edde028?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyc3R5bGlzdCUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NzM5NTUyMHww&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Hairstylist"
                            className="w-10 h-10 rounded-lg object-cover border border-border"
                          />
                          <div className="flex-1 text-left">
                            <p className="text-sm text-foreground">Jordan Williams</p>
                            <p className="text-xs text-muted-foreground">Tomorrow at 2:00 PM</p>
                          </div>
                        </div>

                        {/* Preference Tags */}
                        <div className="flex flex-wrap gap-1.5 justify-start">
                          <div className="px-2.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/30 flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                            <span className="text-xs text-sky-700 dark:text-white">Quiet Chair</span>
                          </div>
                          <div className="px-2.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/30 flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                            <span className="text-xs text-sky-700 dark:text-white">Visual Assist</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step Circle */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-sky-400 flex items-center justify-center text-white shadow-lg z-10">
                    <span className="text-sm">3</span>
                  </div>
                </div>

                {/* Empty space for right column */}
                <div className="hidden md:block" />
              </div>

            </div>
          </div>

          {/* Bottom Message - More Compact */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Every provider receives your accessibility needs automatically. No repeating yourself—just consistent, comfortable service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}