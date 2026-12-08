import React from 'react';
import { Scissors, Sparkles, PawPrint, Dumbbell, Camera, Home } from 'lucide-react';

const quickCategories = [
  { icon: Scissors, label: 'Barbers & Salons' },
  { icon: Sparkles, label: 'Beauty & Spa' },
  { icon: PawPrint, label: 'Pet Services' },
  { icon: Dumbbell, label: 'Fitness' },
  { icon: Camera, label: 'Photography' },
  { icon: Home, label: 'Home Services' },
];

export function QuickCategories() {
  const [isHovering, setIsHovering] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState<number | null>(null);

  return (
    <div className="mt-12">
      <p className="text-center text-muted-foreground mb-6 text-sm">Popular categories</p>
      <div 
        className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {quickCategories.map((category, index) => {
          const Icon = category.icon;
          const isActive = activeCategory === index;
          return (
            <button
              key={index}
              onClick={() => setActiveCategory(index)}
              className={`group flex items-center gap-2 px-5 py-3 bg-card/60 backdrop-blur-sm rounded-full transition-all duration-300 hover:scale-105 ${isHovering ? '' : 'animate-float'} ${isActive ? '' : 'border-b-2 border-transparent'}`}
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              <div className="w-8 h-8 rounded-full bg-black dark:bg-white border border-white/20 dark:border-black/20 group-hover:bg-sky-400 dark:group-hover:bg-sky-400 group-hover:border-transparent dark:group-hover:border-transparent flex items-center justify-center transition-all duration-300">
                <Icon className="w-4 h-4 text-white dark:text-black group-hover:text-white dark:group-hover:text-white" />
              </div>
              <span className="text-sm text-foreground">{category.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}