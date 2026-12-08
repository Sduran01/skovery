import React from 'react';
import { BadgeCheck, Calendar, Users } from 'lucide-react';

const features = [
  {
    icon: BadgeCheck,
    title: "Verified Talent",
    description: "Connect with trusted professionals in your area.",
  },
  {
    icon: Calendar,
    title: "Seamless Booking",
    description: "Real-time availability without the back-and-forth.",
  },
  {
    icon: Users,
    title: "Community Trust",
    description: "See real reviews and photos from past clients.",
  },
];

export function ValueProposition() {
  return (
    <section className="py-20 relative">
      {/* Gradient Background - Removed for consistency */}
      
      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl">Finding providers near you has never been easier.</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-card/60 backdrop-blur-sm rounded-3xl p-8 border border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-muted group-hover:bg-sky-400 flex items-center justify-center mb-6 transition-all duration-300">
                  <Icon className="w-7 h-7 text-foreground group-hover:text-white transition-all duration-300" />
                </div>
                
                <h3 className="mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}