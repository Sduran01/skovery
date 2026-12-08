import React from 'react';
import { MapPin, Search as SearchIcon } from 'lucide-react';
import { Button } from './ui/button';

export function SearchBar() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-card/60 backdrop-blur-xl rounded-3xl p-3 shadow-2xl shadow-black/20 dark:shadow-black/40 border border-border">
        <div className="flex flex-col md:flex-row gap-3 items-stretch">
          {/* Location Input */}
          <div className="flex items-center gap-3 px-5 py-4 bg-background rounded-2xl border-2 border-border/60 md:w-64 flex-shrink-0">
            <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Enter location"
              className="bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground"
            />
          </div>
          
          {/* Service Input */}
          <div className="flex items-center gap-3 px-5 py-4 bg-background rounded-2xl border-2 border-border/60 flex-1">
            <SearchIcon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="What service are you looking for?"
              className="bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground"
            />
          </div>
          
          {/* Search Button */}
          <Button className="rounded-2xl px-8 py-6 bg-black hover:bg-black/90 dark:bg-white dark:hover:bg-white/90 text-white dark:text-black border-0 md:w-auto flex-shrink-0">
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}