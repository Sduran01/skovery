import React from 'react';
import { Heart, MessageCircle, Bookmark, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';

const mockPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1608869776252-33ff061fabf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGhhaXJjdXQlMjBzdHlsZXxlbnwxfHx8fDE3NjczNDI2NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    profileImage: "https://images.unsplash.com/photo-1747832512459-5566e6d0ee5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjczMzg2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    providerName: "Alex Martinez",
    businessName: "Modern Cuts Studio",
    service: "Fade & Styling",
    distance: "1.2 mi",
    price: "$45",
    likes: 234,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1590503347339-ccd768ad83d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwaGFpcmN1dCUyMHJlc3VsdHxlbnwxfHx8fDE3NjcxNDYyNTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    providerName: "Jordan Lee",
    businessName: "The Barber Lounge",
    service: "Classic Trim",
    distance: "2.5 mi",
    price: "$35",
    likes: 189,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1665612077799-c46f96cb0d43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjBhcnRpc3QlMjB3b3JrfGVufDF8fHx8MTc2NzA4ODUwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    providerName: "Sam Rivera",
    businessName: "Ink & Art Studio",
    service: "Custom Tattoo",
    distance: "3.1 mi",
    price: "$150/hr",
    likes: 412,
  },
];

export function DiscoveryTabSection() {
  const [isLiked, setIsLiked] = React.useState(false);
  const [phonePostLiked, setPhonePostLiked] = React.useState(false);
  const [phonePostSaved, setPhonePostSaved] = React.useState(false);
  
  // Random colors for floating elements
  const [heartColor, setHeartColor] = React.useState('#38bdf8'); // sky-400
  const [bookmarkColor, setBookmarkColor] = React.useState('#38bdf8');
  const [messageColor, setMessageColor] = React.useState('#38bdf8');
  
  // Positions for floating elements
  const [heartPos, setHeartPos] = React.useState({ x: -20, y: 80 });
  const [bookmarkPos, setBookmarkPos] = React.useState({ x: -20, y: 120 });
  const [messagePos, setMessagePos] = React.useState({ x: -20, y: 200 });
  
  // Original positions
  const originalPositions = {
    heart: { x: -20, y: 80 },
    bookmark: { x: -20, y: 120 },
    message: { x: -20, y: 200 }
  };
  
  const colors = [
    '#38bdf8', // sky-400
    '#7dd3fc', // sky-300
    '#e879f9', // fuchsia-400
    '#f0abfc', // fuchsia-300
    '#f9a8d4', // pink-300
    '#f472b6', // pink-400
    '#ec4899', // pink-500
    '#db2777', // pink-600
    '#0ea5e9', // sky-500
    '#a78bfa', // violet-400
    '#d946ef', // fuchsia-500
  ];
  
  const getRandomColor = () => {
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const handleClick = (element: string, currentPos: { x: number, y: number }) => {
    // Calculate direction to move off screen
    const angle = Math.random() * Math.PI * 2; // Random direction
    const distance = 2000; // Move far off screen
    const offScreenX = currentPos.x + Math.cos(angle) * distance;
    const offScreenY = currentPos.y + Math.sin(angle) * distance;
    
    // Change color and move off screen
    if (element === 'heart') {
      setHeartColor(getRandomColor());
      setHeartPos({ x: offScreenX, y: offScreenY });
      // Return to original position after delay
      setTimeout(() => {
        setHeartPos(originalPositions.heart);
      }, 800);
    } else if (element === 'bookmark') {
      setBookmarkColor(getRandomColor());
      setBookmarkPos({ x: offScreenX, y: offScreenY });
      setTimeout(() => {
        setBookmarkPos(originalPositions.bookmark);
      }, 800);
    } else if (element === 'message') {
      setMessageColor(getRandomColor());
      setMessagePos({ x: offScreenX, y: offScreenY });
      setTimeout(() => {
        setMessagePos(originalPositions.message);
      }, 800);
    }
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Subtle Background - Removed for consistency */}
      
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="space-y-5">
              <h2 className="text-5xl md:text-6xl tracking-tight">
                Discover with the <span className="text-sky-400">Power of Social</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Swipe through provider posts just like TikTok. See their best work, real results, 
                and authentic reviews from people in your area. All within your set distance.
              </p>
              
              {/* Primary CTA Button */}
              <div className="pt-2">
                <Button className="bg-sky-400 hover:bg-sky-500 text-white border-0 rounded-full px-8 py-6 text-lg shadow-lg shadow-sky-400/10 hover:shadow-xl hover:shadow-sky-400/15 hover:scale-105 transition-all duration-300">
                  Start Discovering
                </Button>
              </div>
            </div>
            
            <div className="space-y-5">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                  <ChevronUp className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h4 className="text-foreground mb-2">Infinite Scroll Discovery</h4>
                  <p className="text-muted-foreground">Browse through endless provider posts showcasing their latest work and transformations.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-all duration-300 ${
                    isLiked 
                      ? 'bg-sky-400' 
                      : 'bg-muted'
                  }`}
                >
                  <Heart className={`w-6 h-6 transition-all duration-300 ${
                    isLiked 
                      ? 'text-white fill-white' 
                      : 'text-foreground'
                  }`} />
                </button>
                <div>
                  <h4 className="text-foreground mb-2">Engage & Save</h4>
                  <p className="text-muted-foreground">Like, comment, and bookmark providers you love for later.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h4 className="text-foreground mb-2">Book Instantly</h4>
                  <p className="text-muted-foreground">Found someone you like? Book directly from the discovery feed—no app switching required.</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-3xl text-foreground mb-1">10K+</div>
                <div className="text-sm text-muted-foreground">Daily Posts</div>
              </div>
              <div>
                <div className="text-3xl text-foreground mb-1">500K+</div>
                <div className="text-sm text-muted-foreground">Engagements</div>
              </div>
              <div>
                <div className="text-3xl text-foreground mb-1">2.5M+</div>
                <div className="text-sm text-muted-foreground">Views</div>
              </div>
            </div>
          </div>
          
          {/* Right: Enhanced Phone Mockup */}
          <div className="flex justify-center relative">
            
            <div className="relative z-10">
              {/* Purple glow effect - Removed per user request */}
              
              {/* Phone Frame */}
              <div className="relative w-[360px] h-[740px] bg-gray-900 rounded-[3.5rem] p-3 shadow-2xl shadow-black/20 dark:shadow-black/40 transform hover:scale-105 transition-transform duration-500">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-8 bg-gray-900 rounded-b-3xl z-10" />
                
                {/* Screen */}
                <div className="w-full h-full bg-white rounded-[3rem] overflow-hidden relative">
                  {/* TikTok-like Post */}
                  <div className="absolute inset-0">
                    <img 
                      src={mockPosts[0].image} 
                      alt="Provider work"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Dark overlay for text legibility */}
                    <div className="absolute inset-0 bg-black/5" />
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-black/40" />
                    
                    {/* Top Bar */}
                    <div className="absolute top-0 left-0 right-0 p-5 pt-12 flex items-center justify-between">
                      <div className="text-white text-sm px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                        Following
                      </div>
                    </div>
                    
                    {/* Right Side Actions - Sky-pink gradient accent */}
                    <div className="absolute right-4 bottom-36 flex flex-col gap-6">
                      <div className="flex flex-col items-center gap-2">
                        <button 
                          onClick={() => setPhonePostLiked(!phonePostLiked)}
                          className={`w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300 border-2 hover:scale-110 active:scale-95 shadow-lg ${ 
                            phonePostLiked
                              ? 'bg-sky-400 border-white/50 shadow-sky-400/40'
                              : 'bg-black/40 border-white/20 hover:bg-black/50 shadow-black/20'
                          }`}
                        >
                          <Heart className={`w-6 h-6 text-white drop-shadow-lg transition-all duration-300 ${
                            phonePostLiked ? 'fill-white' : ''
                          }`} />
                        </button>
                        <span className="text-white text-sm drop-shadow-lg">{phonePostLiked ? mockPosts[0].likes + 1 : mockPosts[0].likes}</span>
                      </div>
                      
                      <div className="flex flex-col items-center gap-2">
                        <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/50 transition-all duration-300 border-2 border-white/20 hover:scale-110 active:scale-95 shadow-lg shadow-black/20">
                          <MessageCircle className="w-6 h-6 text-white drop-shadow-lg" />
                        </button>
                        <span className="text-white text-sm drop-shadow-lg">24</span>
                      </div>
                      
                      <div className="flex flex-col items-center gap-2">
                        <button 
                          onClick={() => setPhonePostSaved(!phonePostSaved)}
                          className={`w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300 border-2 hover:scale-110 active:scale-95 shadow-lg ${
                            phonePostSaved
                              ? 'bg-sky-400 border-white/50 shadow-sky-400/40'
                              : 'bg-black/40 border-white/20 hover:bg-black/50 shadow-black/20'
                          }`}
                        >
                          <Bookmark className={`w-6 h-6 text-white drop-shadow-lg transition-all duration-300 ${
                            phonePostSaved ? 'fill-white' : ''
                          }`} />
                        </button>
                      </div>

                      <div className="w-12 h-12 rounded-xl bg-sky-400 flex items-center justify-center border-2 border-white shadow-lg hover:scale-110 transition-transform">
                        <img 
                          src={mockPosts[0].image}
                          alt="Provider"
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                    </div>
                    
                    {/* Bottom Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 pb-10 text-white space-y-4">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <img 
                            src={mockPosts[0].profileImage} 
                            alt={mockPosts[0].providerName}
                            className="w-12 h-12 rounded-full object-cover bg-white/20 backdrop-blur-md border-2 border-white shadow-xl"
                          />
                          <div>
                            <p className="text-base drop-shadow-lg">{mockPosts[0].providerName}</p>
                            <p className="text-xs text-white/80 drop-shadow-lg">{mockPosts[0].businessName}</p>
                          </div>
                        </div>
                        
                        <p className="text-base mb-2 drop-shadow-lg">{mockPosts[0].service}</p>
                        <p className="text-sm text-white/90 drop-shadow-lg">{mockPosts[0].distance} away • {mockPosts[0].price}</p>
                      </div>
                      
                      {/* Book Now Button */}
                      <Button className="w-full bg-black hover:bg-black/90 text-white border-0 rounded-full py-6 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-[1.02] transition-all duration-200">
                        Book Me
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}