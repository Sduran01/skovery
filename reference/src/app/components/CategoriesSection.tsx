import React from 'react';
import { 
  Scissors, 
  Sparkles, 
  PawPrint, 
  Pen, 
  HandHeart, 
  Dumbbell, 
  Camera, 
  GraduationCap, 
  Home, 
  Car 
} from 'lucide-react';

const categories = [
  { icon: Scissors, label: "Barbers" },
  { icon: Sparkles, label: "Salons" },
  { icon: PawPrint, label: "Pet Grooming" },
  { icon: Pen, label: "Tattoo Artists" },
  { icon: HandHeart, label: "Massage Therapy" },
  { icon: Dumbbell, label: "Personal Training" },
  { icon: Camera, label: "Photography" },
  { icon: GraduationCap, label: "Tutors" },
  { icon: Home, label: "Home Cleaning" },
  { icon: Car, label: "Auto Detailing" },
];

export function CategoriesSection() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="mb-4">Explore Top Categories</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-4 p-8 bg-card rounded-3xl border border-border shadow-lg shadow-sky-400/5 dark:shadow-sky-400/10 hover:shadow-xl hover:shadow-sky-400/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
              >
                <div className="w-20 h-20 rounded-full bg-sky-400 flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                
                <span className="text-center text-foreground">{category.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}