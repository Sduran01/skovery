import React from 'react';
import { ClientAnalyticsData } from './dashboard-types';

export function ClientAnalytics({ analytics, isDarkMode }: { analytics: ClientAnalyticsData; isDarkMode?: boolean }) {
  return (
    <div className={`px-5 py-3 border-b ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
      {/* Compact stats row */}
      <div className="grid grid-cols-4 gap-3">
        <div>
          <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>${analytics.totalRevenue}</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wide">Revenue</div>
        </div>
        
        <div>
          <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{analytics.completedCount}</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wide">Visits</div>
        </div>
        
        <div>
          <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{analytics.showRate}%</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wide">Show Rate</div>
        </div>
        
        <div>
          <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{analytics.cancellationRate}%</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wide">Cancelled</div>
        </div>
      </div>
    </div>
  );
}