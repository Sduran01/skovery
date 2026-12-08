import React from 'react';
import { ArrowLeftRight, Clock, CheckCircle2, Shield } from 'lucide-react';

export function AppointmentSwapSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background - Removed colored gradients for consistency */}
      
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left: Mockup */}
          <div className="relative">
            {/* Appointment Swap Interface */}
            <div className="relative bg-card/60 backdrop-blur-sm border border-border rounded-3xl p-8 shadow-2xl">
              <div className="mb-6">
                <h3 className="text-xl mb-2">Available Swaps</h3>
                <p className="text-sm text-muted-foreground">Find a time that works better for you</p>
              </div>

              {/* Your Appointment */}
              <div className="mb-6 p-5 bg-sky-400/10 backdrop-blur-md border border-sky-400/30 rounded-2xl">
                <p className="text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-600 dark:bg-sky-400" />
                  Your Appointment
                </p>
                <p className="text-lg mb-1">Tomorrow, 5:00 PM</p>
                <p className="text-sm text-muted-foreground">with Alex Johnson</p>
              </div>

              {/* Swap Icon */}
              <div className="flex justify-center -my-3 relative z-10">
                <div className="w-14 h-14 rounded-full bg-sky-400 flex items-center justify-center shadow-lg">
                  <ArrowLeftRight className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Available Appointment */}
              <div className="mt-6 p-5 bg-muted/80 dark:bg-muted/50 border border-border rounded-2xl">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-muted-foreground" />
                  Available from Client S
                </p>
                <p className="text-lg mb-1">Tomorrow, 2:00 PM</p>
                <p className="text-sm text-muted-foreground mb-4">with Alex Johnson</p>
                
                <button className="w-full py-3.5 px-4 bg-black hover:bg-black/90 text-white dark:bg-gray-100 dark:hover:bg-gray-200 dark:text-gray-900 rounded-xl hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg">
                  Request Swap
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6">
                Life Happens<span className="text-pink-600">.</span>
                <br />
                <span className="text-sky-400">
                  Your Appointments Can Move with It
                </span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Suddenly got called into work? Caught in traffic? Need to reschedule but the provider is fully booked? 
                Swap appointments with other clients seamlessly—no stress, no hassle, no losing your spot.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                  <ArrowLeftRight className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h4 className="text-foreground mb-2">Easy Appointment Swapping</h4>
                  <p className="text-muted-foreground">
                    Browse available time slots from other clients and request to swap. Both parties confirm, and you're all set.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h4 className="text-foreground mb-2">Always Anonymous</h4>
                  <p className="text-muted-foreground">
                    Your identity stays completely private. No personal information is ever shared—before, during, or after the swap.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h4 className="text-foreground mb-2">Real-Time Coordination</h4>
                  <p className="text-muted-foreground">
                    Instant messaging makes coordination fast and easy. Swap confirmed in minutes, not hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}