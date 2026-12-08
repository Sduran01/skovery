import React from 'react';
import { TrendingUp, Users, Sparkles, Check, ArrowRight, BarChart3, Heart, Zap, Calendar, UserCircle, Eye, ThumbsUp, Bookmark, ChevronLeft, ChevronRight, MessageCircle, X, Brain, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AuthModal } from './AuthModal';

interface BusinessLandingProps {
  onBusinessLogin?: (email: string) => void;
}

export function BusinessLanding({ onBusinessLogin }: BusinessLandingProps) {
  const [selectedTier, setSelectedTier] = React.useState<'free' | 'pro'>('pro');
  const [showClientModal, setShowClientModal] = React.useState(false);
  const [showAllFeatures, setShowAllFeatures] = React.useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
  const pricingRef = React.useRef<HTMLDivElement>(null);

  const bookingData = [
    { day: 'Mon', bookings: 45 },
    { day: 'Tue', bookings: 62 },
    { day: 'Wed', bookings: 38 },
    { day: 'Thu', bookings: 71 },
    { day: 'Fri', bookings: 55 },
    { day: 'Sat', bookings: 68 },
    { day: 'Sun', bookings: 87 },
  ];

  const discoveryFeatures = [
    {
      icon: TrendingUp,
      title: 'Boost Your Visibility',
      description: 'Get discovered by thousands of potential customers through our Discovery Tab - your services displayed like TikTok content.',
    },
    {
      icon: Users,
      title: 'Social Discovery Meets Business',
      description: 'Turn scrollers into customers. Our algorithm showcases your business to users actively looking for services like yours.',
    },
    {
      icon: Sparkles,
      title: 'Organic Marketing, Amplified',
      description: 'No ads needed. Your profile works 24/7 to attract clients through authentic, engaging content that feels native to the platform.',
    }
  ];

  const tiers = {
    free: {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started',
      cta: 'Start Free',
    },
    pro: {
      name: 'Pro',
      price: '$29',
      period: 'per month',
      description: 'Supercharge your business growth',
      cta: 'Start Pro Trial',
      popular: true
    }
  };

  const comparisonFeatures = [
    { category: 'Profile & Listings', features: [
      { name: 'Business profile', free: true, pro: true },
      { name: 'Service listings', free: '5', pro: 'Unlimited' },
      { name: 'Multi-location management', free: false, pro: true, proNote: '+$29/location' },
      { name: 'Mobile-friendly booking page', free: true, pro: true },
    ]},
    { category: 'Discovery & Visibility', features: [
      { name: 'Search visibility', free: 'Standard', pro: 'Priority' },
      { name: 'Discovery page placement', free: false, pro: 'Priority placement' },
      { name: 'Profile views tracking', free: true, pro: true },
    ]},
    { category: 'Client Management', features: [
      { name: 'Customer reviews & ratings', free: true, pro: true },
      { name: 'Basic client records', free: true, pro: true },
      { name: 'Client CRM (photos, history, birthdays)', free: false, pro: true },
      { name: 'AI-powered client tags', free: false, pro: true },
    ]},
    { category: 'Analytics & Insights', features: [
      { name: 'Analytics dashboard', free: 'Basic', pro: 'Advanced' },
      { name: 'Booking trends & forecasts', free: false, pro: true },
      { name: 'Revenue tracking', free: false, pro: true },
    ]},
    { category: 'Communication & Marketing', features: [
      { name: 'SMS & in-app reminders', free: false, pro: true },
      { name: 'Message blasts (bulk SMS/Email)', free: false, pro: true },
      { name: 'Cross-post to social media', free: false, pro: true },
    ]},
    { category: 'Automation & Tools', features: [
      { name: 'Automation tools', free: false, pro: true },
      { name: 'Cancellation policies', free: false, pro: true },
      { name: 'Schedule overrides', free: false, pro: true },
    ]},
    { category: 'Support', features: [
      { name: 'Customer support', free: 'Standard', pro: 'Priority' },
    ]},
  ];

  const handleToggleFeatures = () => {
    if (showAllFeatures) {
      // If collapsing, scroll to pricing section
      pricingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setShowAllFeatures(!showAllFeatures);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-sm border border-border mb-8">
              <span className="text-sm text-muted-foreground">For Service Providers</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tight mb-6">
              Your Appointment Booking<br />Platform
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Let clients book you anytime, anywhere. Manage your schedule, accept payments, and grow your business—all in one place.
            </p>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
              <span className="text-foreground">Plus:</span> Turn discovery into revenue with social-style visibility that brings new clients to you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="rounded-full px-10 text-lg bg-sky-400 hover:bg-sky-500 text-white shadow-lg transition-all"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setIsAuthModalOpen(true)}
                className="rounded-full px-8 text-lg border-2 border-gray-300 dark:border-gray-600 hover:bg-transparent hover:text-sky-500 hover:border-sky-400 dark:hover:bg-transparent dark:hover:text-sky-400 dark:hover:border-sky-400 transition-all"
              >
                Login to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Features */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl mb-4">
              Everything You Need to Run Your Business
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful tools to manage appointments, grow your presence, and understand your business.
            </p>
          </div>

          {/* Feature 1: Calendar & Booking Management */}
          <div className="mb-24 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-sm border border-sky-400/30 mb-4">
                  <Calendar className="w-4 h-4 text-sky-400" />
                  <span className="text-sm text-sky-300 dark:text-sky-300">Calendar Management</span>
                </div>
                <h3 className="text-3xl md:text-4xl tracking-tight mb-4">
                  Smart Calendar That Works For You
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  View all your appointments at a glance. Set your availability, manage bookings, and never miss a client again.
                </p>
                <ul className="space-y-3">
                  {[
                    'Real-time booking updates',
                    'Customizable availability windows',
                    'Automatic reminders for clients',
                    'Buffer time between appointments',
                    'Recurring appointment support'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-1 lg:order-2">
                {/* Calendar Mockup */}
                <div className="bg-card/60 backdrop-blur-sm border border-border rounded-3xl p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-lg">January 2026</h4>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-2 mb-4">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                      <div key={day} className="text-center text-xs text-muted-foreground py-2">
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-2">
                    {[...Array(35)].map((_, i) => {
                      const day = i - 2;
                      const isToday = day === 15;
                      const bookingCounts = {
                        3: 2, 5: 1, 8: 3, 10: 2, 12: 1, 15: 2, 16: 3, 18: 2, 20: 1, 22: 3, 23: 2, 25: 1, 27: 2, 29: 3
                      };
                      const hasBookings = bookingCounts[day as keyof typeof bookingCounts];
                      const isUnavailable = day < 1 || day > 31;

                      // Generate initials for different days
                      const getClientInitials = (dayNum: number, index: number) => {
                        const initials = ['JD', 'SM', 'TR', 'KC', 'LB', 'MW', 'AP', 'RH', 'NK', 'CF'];
                        return initials[(dayNum + index) % initials.length];
                      };

                      const getAvatarImage = (dayNum: number, index: number) => {
                        const images = [
                          'https://images.unsplash.com/photo-1576558656222-ba66febe3dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc2NzMxMjg3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
                          'https://images.unsplash.com/photo-1705940372495-ab4ed45d3102?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwZmFjZXxlbnwxfHx8fDE3NjcyNzgyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
                          'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjcyNzU0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
                          'https://images.unsplash.com/photo-1540222797359-e9b786124d4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFkdWx0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNjczMTUxNTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
                          'https://images.unsplash.com/photo-1579420593648-0deba81fd762?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBoZWFkc2hvdCUyMHNtaWxlfGVufDF8fHx8MTc2NzI4NzM1NHww&ixlib=rb-4.1.0&q=80&w=1080',
                          'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NzM1NjYyM3ww&ixlib=rb-4.1.0&q=80&w=1080'
                        ];
                        return images[(dayNum + index) % images.length];
                      };

                      // Special handling for today (Jan 15) - use the same 2 images as Today's Schedule
                      const getTodayAvatarImage = (index: number) => {
                        const todayImages = [
                          'https://images.unsplash.com/photo-1576558656222-ba66febe3dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc2NzMxMjg3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
                          'https://images.unsplash.com/photo-1705940372495-ab4ed45d3102?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwZmFjZXxlbnwxfHx8fDE3NjcyNzgyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
                        ];
                        return todayImages[index];
                      };

                      const getAvatarColor = (index: number) => {
                        const colors = [
                          'bg-sky-400',
                          'bg-pink-500',
                          'bg-sky-300',
                          'bg-pink-400',
                          'bg-indigo-500',
                          'bg-rose-500'
                        ];
                        return colors[index % colors.length];
                      };

                      return (
                        <div
                          key={i}
                          className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm relative transition-all
                            ${isUnavailable ? 'text-muted-foreground/30' : ''}
                            ${isToday ? 'bg-sky-400 text-white font-semibold shadow-lg' : ''}
                            ${hasBookings && !isToday ? 'bg-muted text-foreground hover:bg-muted/80' : ''}
                            ${!hasBookings && !isToday && !isUnavailable ? 'hover:bg-muted/50' : ''}
                          `}
                        >
                          <span className={hasBookings ? 'mb-3' : ''}>{!isUnavailable && day}</span>
                          {hasBookings && !isToday && (
                            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex -space-x-1">
                              {[...Array(Math.min(hasBookings, 3))].map((_, idx) => (
                                <img 
                                  key={idx} 
                                  src={getAvatarImage(day, idx)}
                                  alt="Client"
                                  className="w-4 h-4 rounded-full border border-white dark:border-gray-800 object-cover shadow-sm"
                                />
                              ))}
                            </div>
                          )}
                          {isToday && (
                            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex -space-x-1">
                              {[...Array(2)].map((_, idx) => (
                                <img 
                                  key={idx} 
                                  src={getTodayAvatarImage(idx)}
                                  alt="Client"
                                  className="w-4 h-4 rounded-full border-2 border-white object-cover shadow-sm"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Today's Appointments */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-3">Today's Schedule (Jan 15)</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
                        <img 
                          src="https://images.unsplash.com/photo-1576558656222-ba66febe3dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc2NzMxMjg3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                          alt="Client J"
                          className="w-10 h-10 rounded-full object-cover border-2 border-sky-400"
                        />
                        <div className="w-1 h-12 bg-sky-400 rounded-full" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm">Haircut - Client J</p>
                          <p className="text-xs text-muted-foreground">2:00 PM - 3:00 PM</p>
                        </div>
                        <button className="w-8 h-8 rounded-lg hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                          <MessageCircle className="w-4 h-4 text-muted-foreground hover:text-sky-500" />
                        </button>
                        <button className="w-8 h-8 rounded-lg hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                          <X className="w-4 h-4 text-muted-foreground hover:text-red-600" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
                        <img 
                          src="https://images.unsplash.com/photo-1705940372495-ab4ed45d3102?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwZmFjZXxlbnwxfHx8fDE3NjcyNzgyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                          alt="Client S"
                          className="w-10 h-10 rounded-full object-cover border-2 border-pink-500"
                        />
                        <div className="w-1 h-12 bg-pink-500 rounded-full" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm">Color Treatment - Client S</p>
                          <p className="text-xs text-muted-foreground">5:00 PM - 6:30 PM</p>
                        </div>
                        <button className="w-8 h-8 rounded-lg hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                          <MessageCircle className="w-4 h-4 text-muted-foreground hover:text-sky-500" />
                        </button>
                        <button className="w-8 h-8 rounded-lg hover:bg-background flex items-center justify-center transition-colors flex-shrink-0">
                          <X className="w-4 h-4 text-muted-foreground hover:text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Discovery Feed & Profile */}
          <div className="mb-24 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center relative">
                <div className="relative z-10">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-sky-400/30 rounded-[3rem] blur-3xl opacity-30 scale-105 animate-pulse" />
                  
                  {/* Phone Frame */}
                  <div className="relative w-[360px] h-[740px] bg-gray-900 rounded-[3.5rem] p-3 shadow-2xl shadow-sky-400/40 dark:shadow-sky-400/60 transform hover:scale-105 transition-transform duration-500">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-8 bg-gray-900 rounded-b-3xl z-10" />
                    
                    {/* Screen */}
                    <div className="w-full h-full bg-white rounded-[3rem] overflow-hidden relative">
                      {/* TikTok-like Post */}
                      <div className="absolute inset-0">
                        <img 
                          src="https://images.unsplash.com/photo-1608869776252-33ff061fabf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGhhaXJjdXQlMjBzdHlsZXxlbnwxfHx8fDE3NjczNDI2NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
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
                        
                        {/* Right Side Actions */}
                        <div className="absolute right-4 bottom-36 flex flex-col gap-6">
                          <div className="flex flex-col items-center gap-2">
                            <button 
                              className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/50 transition-all duration-300 border-2 border-white/20 hover:scale-110 active:scale-95 shadow-lg shadow-black/20"
                            >
                              <Heart className="w-6 h-6 text-white drop-shadow-lg" />
                            </button>
                            <span className="text-white text-sm drop-shadow-lg">234</span>
                          </div>
                          
                          <div className="flex flex-col items-center gap-2">
                            <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/50 transition-all duration-300 border-2 border-white/20 hover:scale-110 active:scale-95 shadow-lg shadow-black/20">
                              <MessageCircle className="w-6 h-6 text-white drop-shadow-lg" />
                            </button>
                            <span className="text-white text-sm drop-shadow-lg">24</span>
                          </div>
                          
                          <div className="flex flex-col items-center gap-2">
                            <button 
                              className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/50 transition-all duration-300 border-2 border-white/20 hover:scale-110 active:scale-95 shadow-lg shadow-black/20"
                            >
                              <Bookmark className="w-6 h-6 text-white drop-shadow-lg" />
                            </button>
                          </div>

                          <div className="w-12 h-12 rounded-xl bg-sky-400 flex items-center justify-center border-2 border-white shadow-lg hover:scale-110 transition-transform">
                            <img 
                              src="https://images.unsplash.com/photo-1576558656222-ba66febe3dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGhhaXJjdXQlMjBzdHlsZXxlbnwxfHx8fDE3NjczNDI2NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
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
                                src="https://images.unsplash.com/photo-1747832512459-5566e6d0ee5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjczMzg2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                                alt="Alex Martinez"
                                className="w-12 h-12 rounded-full object-cover bg-white/20 backdrop-blur-md border-2 border-white shadow-xl"
                              />
                              <div>
                                <p className="text-base drop-shadow-lg">Alex Martinez</p>
                                <p className="text-xs text-white/80 drop-shadow-lg">Modern Cuts Studio</p>
                              </div>
                            </div>
                            
                            <p className="text-base mb-2 drop-shadow-lg">Fade & Styling</p>
                            <p className="text-sm text-white/90 drop-shadow-lg">1.2 mi away • $45</p>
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

              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-sm border border-border mb-4">
                  <UserCircle className="w-4 h-4 text-foreground" />
                  <span className="text-sm text-muted-foreground">Discovery Feed</span>
                </div>
                <h3 className="text-3xl md:text-4xl tracking-tight mb-4">
                  How Your Clients See You
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  Your work appears in the Discovery Feed just like TikTok. Clients can swipe through, like, comment, save, and book you directly—all from your posts.
                </p>
                <p className="text-lg mb-6 text-foreground">
                  Build credibility through authentic engagement. Every like, comment, and save signals trust to new clients discovering your work.
                </p>
                <ul className="space-y-3">
                  {[
                    'Showcase your work with full-screen photo posts',
                    'Clients book directly from the feed',
                    'Track likes, comments, saves, and profile views',
                    'Build a follower base organically',
                    'Algorithm optimized for local discovery'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Business Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
                  <div className="text-center">
                    <p className="text-2xl mb-1">2.8k</p>
                    <p className="text-xs text-muted-foreground">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl mb-1">1.2k</p>
                    <p className="text-xs text-muted-foreground">Total Saves</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl mb-1">12.4k</p>
                    <p className="text-xs text-muted-foreground">Profile Views</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3: Analytics */}
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-sm border border-border mb-4">
                  <BarChart3 className="w-4 h-4 text-foreground" />
                  <span className="text-sm text-muted-foreground">Analytics</span>
                </div>
                <h3 className="text-3xl md:text-4xl tracking-tight mb-4">
                  Understand Your Business
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  See what's working with real-time insights. Track bookings, revenue, popular services, and client trends.
                </p>
                <ul className="space-y-3">
                  {[
                    'Revenue tracking & forecasts',
                    'Booking patterns & trends',
                    'Popular services analysis',
                    'Client retention metrics',
                    'Discovery feed performance'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-1 lg:order-2">
                {/* Analytics Dashboard Mockup */}
                <div className="bg-card/60 backdrop-blur-sm border border-border rounded-3xl p-6 shadow-2xl">
                  <div className="mb-6">
                    <h4 className="text-lg mb-1">Analytics Overview</h4>
                    <p className="text-sm text-muted-foreground">Last 30 days</p>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-muted/50 rounded-2xl p-4 border border-gray-200 dark:border-gray-700">
                      <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                      <p className="text-3xl">$4,250</p>
                      <p className="text-xs text-muted-foreground mt-1">↑ 12% from last month</p>
                    </div>
                    <div className="bg-muted/50 rounded-2xl p-4 border border-gray-200 dark:border-gray-700">
                      <p className="text-sm text-muted-foreground mb-1">Bookings</p>
                      <p className="text-3xl">87</p>
                      <p className="text-xs text-muted-foreground mt-1">↑ 8% from last month</p>
                    </div>
                  </div>

                  {/* Chart Visualization */}
                  <div className="bg-background/50 rounded-2xl p-4 border border-border">
                    <p className="text-sm mb-4">Booking Trends</p>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={bookingData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                        <XAxis 
                          dataKey="day" 
                          stroke="currentColor" 
                          opacity={0.5}
                          fontSize={12}
                        />
                        <YAxis 
                          stroke="currentColor" 
                          opacity={0.5}
                          fontSize={12}
                        />
                        <Tooltip 
                          cursor={{ fill: 'rgba(147, 51, 234, 0.1)' }}
                          position={{ y: 0 }}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              return (
                                <div className="bg-sky-400 text-white px-3 py-1.5 rounded-lg shadow-lg text-sm">
                                  {payload[0].value} bookings
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar 
                          dataKey="bookings" 
                          fill="#38bdf8" 
                          radius={[8, 8, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Top Services */}
                  <div className="mt-4 space-y-2">
                    <p className="text-sm mb-3">Top Services</p>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                      <span className="text-sm">Haircut & Style</span>
                      <span className="text-sm text-muted-foreground">32 bookings</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                      <span className="text-sm">Color Treatment</span>
                      <span className="text-sm text-muted-foreground">28 bookings</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 4: Retention with AI */}
          <div className="mt-24 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Visual Example */}
              <div className="order-2 lg:order-1">
                <div className="bg-card/60 backdrop-blur-sm border-2 border-border rounded-2xl p-6 shadow-xl max-w-md mx-auto">
                  {/* Header with Profile */}
                  <div className="flex items-center gap-4 mb-6 pb-5 border-b border-border">
                    <img 
                      src="https://images.unsplash.com/photo-1576558656222-ba66febe3dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc2NzMxMjg3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="John Davidson"
                      className="w-14 h-14 rounded-full object-cover border-2 border-sky-400"
                    />
                    <div className="flex-1">
                      <h4 className="mb-1">John Davidson</h4>
                      <p className="text-xs text-muted-foreground">Client since Jan 2025</p>
                    </div>
                  </div>

                  {/* Next Appointment */}
                  <div className="mb-5 p-3 rounded-lg">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Next Appointment</p>
                    <p className="text-sm">Haircut • Today at 2:00 PM</p>
                  </div>

                  {/* AI Generated Tags */}
                  <div className="mb-5">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2.5">AI Tags</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-sky-400/10 backdrop-blur-sm border border-sky-400/20 text-sky-600 text-xs">
                        Loves Football
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-sky-400/10 backdrop-blur-sm border border-sky-400/20 text-sky-600 text-xs">
                        Back Support
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-sky-400/10 backdrop-blur-sm border border-sky-400/20 text-sky-600 text-xs">
                        Alcohol-Free
                      </span>
                    </div>
                  </div>

                  {/* Provider Notes */}
                  <div className="mb-5">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2.5">Provider Notes</p>
                    <div className="space-y-2">
                      <div className="p-2.5 bg-muted/40 rounded-lg">
                        <p className="text-[10px] text-muted-foreground mb-1">Jan 10, 2026</p>
                        <p className="text-xs">Discussed playoffs. Recline chair slowly.</p>
                      </div>
                      <div className="p-2.5 bg-muted/40 rounded-lg">
                        <p className="text-[10px] text-muted-foreground mb-1">Dec 28, 2025</p>
                        <p className="text-xs">Used alcohol-free products. Happy with result.</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-5 p-3 bg-muted/30 rounded-lg">
                    <div className="text-center">
                      <p className="text-sm mb-0.5">8</p>
                      <p className="text-[10px] text-muted-foreground">Visits</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm mb-0.5">100%</p>
                      <p className="text-[10px] text-muted-foreground">Show Rate</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm mb-0.5">$360</p>
                      <p className="text-[10px] text-muted-foreground">Spent</p>
                    </div>
                  </div>

                  {/* Add Note Button */}
                  <button className="w-full px-4 py-2.5 rounded-lg bg-sky-400 hover:bg-sky-500 text-white text-sm transition-colors">
                    Add Note
                  </button>
                </div>
              </div>

              {/* Right: Explanation */}
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 backdrop-blur-sm border border-border mb-4">
                  <span className="text-sm text-muted-foreground">Retention with AI</span>
                </div>
                <h3 className="text-3xl md:text-4xl tracking-tight mb-4">
                  Never Forget Your Clients
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  Clients share their preferences once. Our AI instantly creates smart tags so you always remember what matters—from conversation topics to product preferences.
                </p>
                
                <ul className="space-y-3">
                  {[
                    'AI-powered tags from client bio',
                    'Add your own notes after each visit',
                    'See everything at a glance',
                    'Track preferences & history',
                    'Build stronger relationships'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section ref={pricingRef} className="py-20 relative scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl tracking-tight mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start free, upgrade when you're ready to scale
            </p>
          </div>

          {/* Comparison Table */}
          <div className="max-w-6xl mx-auto relative">
            {/* Most Popular Badge - Positioned outside container */}
            {tiers.pro.popular && (
              <div className="absolute -top-3 left-[83.333%] -translate-x-1/2 z-20">
                <div className="px-3 py-1 rounded-full bg-yellow-400 text-white text-xs flex items-center gap-1 shadow-lg">
                  <Heart className="w-3 h-3 fill-current" />
                  <span>Most Popular</span>
                </div>
              </div>
            )}
            
            <div className="bg-card/60 backdrop-blur-sm border-2 border-border rounded-3xl overflow-hidden shadow-2xl">
              {/* Header Row */}
              <div className="grid grid-cols-3 gap-px bg-border">
                {/* Feature Column Header */}
                <div className="bg-background p-6">
                  <h3 className="text-lg">Features</h3>
                </div>
                
                {/* Free Tier Header */}
                <div className="bg-background p-6 text-center">
                  <h3 className="text-2xl mb-2">{tiers.free.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{tiers.free.description}</p>
                  <div className="flex items-baseline justify-center gap-2 mb-4">
                    <span className="text-4xl">{tiers.free.price}</span>
                    <span className="text-muted-foreground text-sm">/ {tiers.free.period}</span>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full rounded-full bg-white dark:bg-white text-foreground hover:bg-sky-400/8 hover:text-sky-500"
                  >
                    {tiers.free.cta}
                  </Button>
                </div>
                
                {/* Pro Tier Header */}
                <div className="bg-sky-400 p-6 text-center relative">
                  <h3 className="text-2xl text-white mb-2">{tiers.pro.name}</h3>
                  <p className="text-white/90 text-sm mb-3">{tiers.pro.description}</p>
                  <div className="flex items-baseline justify-center gap-2 mb-4 text-white">
                    <span className="text-4xl">{tiers.pro.price}</span>
                    <span className="text-white/90 text-sm">/ {tiers.pro.period}</span>
                  </div>
                  <Button 
                    className="w-full rounded-full bg-white text-sky-600 hover:bg-white/90"
                  >
                    {tiers.pro.cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

              {/* Feature Comparison Rows */}
              {comparisonFeatures
                .slice(0, showAllFeatures ? comparisonFeatures.length : 3)
                .map((section, sectionIdx) => (
                <div 
                  key={sectionIdx}
                  className="animate-in fade-in slide-in-from-top-4 duration-300"
                  style={{ animationDelay: `${sectionIdx * 50}ms` }}
                >
                  {/* Category Header */}
                  <div className="grid grid-cols-3 gap-px bg-border">
                    <div className="bg-muted/50 px-6 py-3 col-span-3">
                      <h4 className="text-sm uppercase tracking-wider text-muted-foreground">{section.category}</h4>
                    </div>
                  </div>
                  
                  {/* Feature Rows */}
                  {section.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="grid grid-cols-3 gap-px bg-border">
                      {/* Feature Name */}
                      <div className="bg-background px-6 py-4">
                        <span className="text-sm">{feature.name}</span>
                      </div>
                      
                      {/* Free Tier Value */}
                      <div className="bg-background px-6 py-4 flex items-center justify-center">
                        {typeof feature.free === 'boolean' ? (
                          feature.free ? (
                            <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                              <Check className="w-3 h-3 text-foreground" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 flex items-center justify-center">
                              <X className="w-3 h-3 text-muted-foreground" />
                            </div>
                          )
                        ) : (
                          <span className="text-sm text-muted-foreground">{feature.free}</span>
                        )}
                      </div>
                      
                      {/* Pro Tier Value */}
                      <div className="bg-sky-400/5 px-6 py-4 flex items-center justify-center">
                        {typeof feature.pro === 'boolean' ? (
                          feature.pro ? (
                            <div className="w-5 h-5 rounded-full bg-sky-400 flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 flex items-center justify-center">
                              <X className="w-3 h-3 text-muted-foreground" />
                            </div>
                          )
                        ) : (
                          <div className="text-center">
                            <span className="text-sm text-foreground">{feature.pro}</span>
                            {feature.proNote && (
                              <span className="block text-xs text-muted-foreground mt-1">{feature.proNote}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Show More/Less Button */}
          <div className="max-w-6xl mx-auto mt-6 flex justify-center">
            <button
              onClick={handleToggleFeatures}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-card border-2 border-border hover:border-sky-400 hover:text-sky-500 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <span className="text-sm">
                {showAllFeatures ? 'Show Less' : 'Show All Features'}
              </span>
              {showAllFeatures ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl tracking-tight mb-6">
              Ready to Grow Your Business?
            </h2>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join thousands of service providers already growing with skovery<span className="text-sky-500">.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="rounded-full px-10 text-lg bg-sky-400 hover:bg-sky-500 text-white shadow-lg transition-all"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setIsAuthModalOpen(true)}
                className="rounded-full px-8 text-lg border-2 border-gray-300 dark:border-gray-600 hover:bg-transparent hover:text-sky-500 hover:border-sky-400 dark:hover:bg-transparent dark:hover:text-sky-400 dark:hover:border-sky-400 transition-all"
              >
                Login to Dashboard
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-6">
              No credit card required • Upgrade anytime
            </p>
          </div>
        </div>
      </section>

      {/* Client Detail Modal */}
      {showClientModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowClientModal(false)}>
          <div className="bg-background border-2 border-sky-400 rounded-3xl p-8 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1576558656222-ba66febe3dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc2NzMxMjg3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Client J"
                  className="w-20 h-20 rounded-full object-cover border-4 border-sky-400"
                />
                <div>
                  <h3 className="text-2xl mb-1">John Davidson</h3>
                  <p className="text-sm text-muted-foreground">Client since Jan 2025 • 8 visits</p>
                  <p className="text-sm text-muted-foreground">Next: Haircut • Today at 2:00 PM</p>
                </div>
              </div>
              <button 
                onClick={() => setShowClientModal(false)}
                className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tags Section */}
            <div className="mb-6">
              <h4 className="text-sm mb-3">AI-Generated Tags</h4>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-sky-400/10 border border-sky-400 text-sky-600 dark:text-sky-400 text-sm">
                  <Tag className="w-3 h-3" />
                  Loves Football
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-sky-400/10 border border-sky-400 text-sky-600 dark:text-sky-400 text-sm">
                  <Tag className="w-3 h-3" />
                  Back Support Needed
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-green-500/10 border border-green-500 text-green-700 dark:text-green-400 text-sm">
                  <Tag className="w-3 h-3" />
                  Alcohol-Free Products
                </span>
              </div>
            </div>

            {/* Original Bio */}
            <div className="mb-6 p-4 bg-muted/50 rounded-2xl border border-border">
              <h4 className="text-sm mb-2 flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-muted-foreground" />
                Original Client Bio
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                "I love chatting about football, but I have a bad back so I need the chair reclined slowly. Also, no alcohol in the aftershave please."
              </p>
            </div>

            {/* Notes Section */}
            <div className="mb-6">
              <h4 className="text-sm mb-3">Provider Notes</h4>
              <div className="space-y-3">
                <div className="p-3 bg-muted/30 rounded-xl border border-border">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-xs text-muted-foreground">Jan 10, 2026</p>
                  </div>
                  <p className="text-sm">Really enjoyed discussing the playoffs. Make sure to recline chair slowly - mentioned back pain again.</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-xl border border-border">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-xs text-muted-foreground">Dec 28, 2025</p>
                  </div>
                  <p className="text-sm">Used alcohol-free aftershave. Client very happy with the result. Prefers shorter on the sides.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button className="flex-1 bg-sky-400 hover:bg-sky-500 text-white rounded-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                Message Client
              </Button>
              <Button variant="outline" className="flex-1 rounded-full border-2 hover:bg-muted">
                Add Note
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        initialMode="signin"
        isBusiness={true}
        onBusinessLogin={onBusinessLogin}
      />
    </div>
  );
}