import React from 'react';
import { Star, Sparkles, Users, Bookmark, Eye, MapPin, MousePointer2 } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface Provider {
  id: number;
  name: string;
  rating: number;
  image: string;
  profileImage: string;
  isPromoted: boolean;
  followers: number;
  saves: number;
  visits: number;
  distance: number;
}

interface ProviderCardProps {
  provider: Provider;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  const [isHovered, setIsHovered] = React.useState(false);
  
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  return (
    <div 
      className="flex-shrink-0 w-80 group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-card rounded-3xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-all duration-500 ease-out hover:-translate-y-1 relative">
        {/* Image Container */}
        <div className="relative h-40 overflow-hidden bg-muted/20">
          <img
            src={provider.image}
            alt={provider.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          
          {/* Overlay for text legibility */}
          <div className="absolute inset-0 bg-black/40 pointer-events-none" />
          
          {/* Promoted Badge */}
          {provider.isPromoted && (
            <div className="absolute top-3 right-3">
              <Badge className={`backdrop-blur-md border rounded-full px-3 py-1.5 shadow-lg transition-all duration-700 ease-in-out ${
                isHovered 
                  ? 'bg-sky-400 border-transparent' 
                  : 'bg-black/70 border-white/20'
              }`}>
                <span className="text-xs font-medium text-white">Promoted</span>
              </Badge>
            </div>
          )}
          
          {/* Hover Indicator - subtle pulsing hint */}
          <div className={`absolute bottom-0 left-0 right-0 h-12 bg-black/40 flex items-end justify-center pb-2 transition-opacity duration-500 ease-out ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
            <div className="flex items-center gap-1.5 text-white text-xs backdrop-blur-sm bg-black/20 px-3 py-1 rounded-full animate-[pulse_4s_ease-in-out_infinite]">
              <MousePointer2 className="w-3 h-3" />
              <span>Hover to book</span>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4">
          {/* Profile and Name */}
          <div className="flex items-center gap-2.5 mb-3">
            <img
              src={provider.profileImage}
              alt={`${provider.name} profile`}
              className="w-10 h-10 rounded-full object-cover border-2 border-sky-400/60 transition-transform duration-300 ease-out group-hover:scale-110"
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-foreground mb-0.5 text-base truncate">{provider.name}</h3>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                <span className="text-xs text-muted-foreground">{provider.distance} mi away</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            <div className="text-center">
              <div className="flex items-center justify-center gap-0.5 mb-0.5">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                <span className="text-xs text-foreground">{provider.rating}</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Rating</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-0.5 mb-0.5">
                <Users className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-foreground">{formatNumber(provider.followers)}</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Follows</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-0.5 mb-0.5">
                <Bookmark className="w-3 h-3 fill-sky-400 text-sky-400" />
                <span className="text-xs text-foreground">{formatNumber(provider.saves)}</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Saves</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-0.5 mb-0.5">
                <Eye className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-foreground">{formatNumber(provider.visits)}</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Visits</span>
            </div>
          </div>

          {/* Book Me Button - Shows on Hover */}
          <div 
            className={`overflow-hidden transition-all duration-500 ease-out ${
              isHovered ? 'max-h-20 opacity-100 mt-0' : 'max-h-0 opacity-0 mt-[-8px]'
            }`}
          >
            <Button className="w-full bg-foreground hover:bg-foreground/90 text-background border-0 rounded-xl py-5 text-sm shadow-lg transition-all duration-300 ease-out hover:scale-[1.02]">
              Book Me
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}