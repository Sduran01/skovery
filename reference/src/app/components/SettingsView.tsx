import React from 'react';
import { X, Square, RoundedCorner, Sparkles, MessageSquarePlus, ChevronLeft } from 'lucide-react';
import { Appointment } from './dashboard-types';

interface SettingsViewProps {
  onClose: () => void;
  appointmentCardStyle: 'rounded' | 'square';
  setAppointmentCardStyle: (style: 'rounded' | 'square') => void;
  autoFitGapEnabled: boolean;
  setAutoFitGapEnabled: (enabled: boolean) => void;
  showAddAppointmentPrompts: boolean;
  setShowAddAppointmentPrompts: (show: boolean) => void;
  sampleAppointments: Appointment[];
  isDarkMode: boolean;
}

export function SettingsView({
  onClose,
  appointmentCardStyle,
  setAppointmentCardStyle,
  autoFitGapEnabled,
  setAutoFitGapEnabled,
  showAddAppointmentPrompts,
  setShowAddAppointmentPrompts,
  sampleAppointments,
  isDarkMode
}: SettingsViewProps) {
  const [selectedSetting, setSelectedSetting] = React.useState<'cardStyle' | 'smartGaps' | 'addPrompts'>('cardStyle');

  const settingsConfig = [
    {
      id: 'cardStyle' as const,
      icon: Square,
      title: 'Card Style',
      currentValue: appointmentCardStyle === 'rounded' ? 'Rounded' : 'Square',
    },
    {
      id: 'smartGaps' as const,
      icon: Sparkles,
      title: 'Smart Gaps',
      currentValue: autoFitGapEnabled ? 'On' : 'Off',
    },
    {
      id: 'addPrompts' as const,
      icon: MessageSquarePlus,
      title: 'Add Prompts',
      currentValue: showAddAppointmentPrompts ? 'Visible' : 'Hidden',
    }
  ];

  const renderCardStylePreview = () => {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Card Style</h3>
          <p className={`text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>Change appointment card shape</p>
        </div>

        {/* Toggle Controls */}
        <div className="flex gap-3">
          <button
            onClick={() => setAppointmentCardStyle('square')}
            className={`flex-1 px-4 py-3 rounded-xl border transition-all duration-200 ${
              appointmentCardStyle === 'square'
                ? (isDarkMode ? 'bg-white/10 border-white/20 shadow-lg' : 'bg-gray-200 border-gray-300 shadow-lg')
                : (isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/8' : 'bg-gray-50 border-gray-200 hover:bg-gray-100')
            }`}
          >
            <div className={`text-sm font-medium ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Square corners</div>
          </button>
          <button
            onClick={() => setAppointmentCardStyle('rounded')}
            className={`flex-1 px-4 py-3 rounded-xl border transition-all duration-200 ${
              appointmentCardStyle === 'rounded'
                ? (isDarkMode ? 'bg-white/10 border-white/20 shadow-lg' : 'bg-gray-200 border-gray-300 shadow-lg')
                : (isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/8' : 'bg-gray-50 border-gray-200 hover:bg-gray-100')
            }`}
          >
            <div className={`text-sm font-medium ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Rounded corners</div>
          </button>
        </div>

        {/* Live Calendar Preview */}
        <div className={`rounded-2xl overflow-hidden border shadow-2xl ${isDarkMode ? 'bg-[#1a1f2e] border-white/10' : 'bg-white border-gray-200'}`}>
          {/* Calendar Header */}
          <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-white/10 bg-[#232938]' : 'border-gray-200 bg-gray-50'}`}>
            <div className={`text-sm font-medium ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Today · Calendar View</div>
          </div>

          {/* Timeline */}
          <div className="p-6">
            <div className="space-y-4">
              {/* 2:00 PM - Completed appointment */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>2:00 PM</div>
                <div className="flex-1">
                  <div 
                    className={`relative bg-green-100/80 border-l-4 border-green-600 px-4 py-3 shadow-lg backdrop-blur-sm transition-all duration-500 ${
                      appointmentCardStyle === 'rounded' ? 'rounded-lg' : 'rounded-none'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Marcus Johnson</div>
                        <div className="text-xs mt-0.5 text-gray-700">Haircut & Beard Trim</div>
                      </div>
                      <div className={`px-2 py-0.5 text-[10px] font-medium bg-green-100 border border-green-200 text-green-700 ${
                        appointmentCardStyle === 'rounded' ? 'rounded-full' : 'rounded-sm'
                      }`}>
                        completed
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3:00 PM - Confirmed appointment */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>3:00 PM</div>
                <div className="flex-1">
                  <div 
                    className={`relative bg-sky-100/80 border-l-4 border-sky-400 px-4 py-3 shadow-lg backdrop-blur-sm transition-all duration-500 ${
                      appointmentCardStyle === 'rounded' ? 'rounded-lg' : 'rounded-none'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Sarah Mitchell</div>
                        <div className="text-xs mt-0.5 text-gray-700">Balayage Color</div>
                      </div>
                      <div className={`px-2 py-0.5 text-[10px] font-medium bg-sky-100 border border-sky-200 text-sky-600 ${
                        appointmentCardStyle === 'rounded' ? 'rounded-full' : 'rounded-sm'
                      }`}>
                        confirmed
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSmartGapsPreview = () => {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Smart Gaps</h3>
          <p className={`text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>Highlight time gaps that fit service duration</p>
        </div>

        {/* Toggle Control */}
        <div className={`rounded-xl px-6 py-4 border ${isDarkMode ? 'bg-[#1a1f2e] border-white/10' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-sm font-medium ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Smart Gap Highlighting</div>
              <div className={`text-xs mt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>Show available slots during appointment creation</div>
            </div>
            <button
              onClick={() => setAutoFitGapEnabled(!autoFitGapEnabled)}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                autoFitGapEnabled ? 'bg-emerald-500' : (isDarkMode ? 'bg-white/20' : 'bg-gray-300')
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform shadow-md ${
                  autoFitGapEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Live Calendar Preview */}
        <div className={`rounded-2xl overflow-hidden border shadow-2xl ${isDarkMode ? 'bg-[#1a1f2e] border-white/10' : 'bg-white border-gray-200'}`}>
          {/* Calendar Header */}
          <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-white/10 bg-[#232938]' : 'border-gray-200 bg-gray-50'}`}>
            <div className={`text-sm font-medium ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Creating Appointment · 60 min service</div>
          </div>

          {/* Timeline */}
          <div className="p-6">
            <div className="space-y-4">
              {/* 12:00 PM - Existing appointment */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>12:00 PM</div>
                <div className="flex-1">
                  <div className="relative bg-sky-100/80 border-l-4 border-sky-400 px-3 py-2 shadow-lg backdrop-blur-sm">
                    <div className="text-sm font-semibold text-gray-900">David Kim</div>
                    <div className="text-xs text-gray-700">Men's Haircut</div>
                  </div>
                </div>
              </div>

              {/* 1:00 PM - Available gap (Recommended) */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>1:00 PM</div>
                <div className="flex-1">
                  <div 
                    className={`relative px-4 py-4 transition-all duration-500 ${
                      autoFitGapEnabled
                        ? 'bg-purple-200 border-2 border-dashed border-purple-400'
                        : (isDarkMode ? 'bg-white/5 border border-dashed border-white/10' : 'bg-gray-50 border border-dashed border-gray-200')
                    }`}
                  >
                    {autoFitGapEnabled ? (
                      <div className="text-center space-y-2">
                        <div className="flex justify-center">
                          <div className="px-3 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">
                            Previewing
                          </div>
                        </div>
                        <div className="text-sm font-medium text-purple-700">
                          Preview slot
                        </div>
                        <div className="text-xs text-purple-600">
                          8:00 AM - 8:30 AM (30 min)
                        </div>
                      </div>
                    ) : (
                      <div className="h-12"></div>
                    )}
                  </div>
                </div>
              </div>

              {/* 2:00 PM - Existing appointment */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>2:00 PM</div>
                <div className="flex-1">
                  <div className="relative bg-sky-100/80 border-l-4 border-sky-400 px-3 py-2 shadow-lg backdrop-blur-sm">
                    <div className="text-sm font-semibold text-gray-900">Sarah Mitchell</div>
                    <div className="text-xs text-gray-700">Color Treatment</div>
                  </div>
                </div>
              </div>

              {/* 3:30 PM - Available gap (Add prompt style) */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>3:30 PM</div>
                <div className="flex-1">
                  <div 
                    className={`relative px-3 py-2 transition-all duration-300 ${
                      autoFitGapEnabled
                        ? (isDarkMode ? 'bg-[#232938] border border-white/10 hover:bg-[#2a3142] cursor-pointer group' : 'bg-white border border-gray-200 hover:bg-gray-50 cursor-pointer group')
                        : (isDarkMode ? 'border border-dashed border-white/10 bg-transparent' : 'border border-dashed border-gray-200 bg-transparent')
                    }`}
                  >
                    {autoFitGapEnabled ? (
                      <div className="flex items-center justify-between">
                        <div className={`flex items-center gap-2 group-hover:text-sky-400 transition-colors ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          <span className="text-sm font-medium">Add appointment here</span>
                        </div>
                        <div className="text-xs text-sky-400 font-medium">+ 3:30 PM</div>
                      </div>
                    ) : (
                      <div className="h-5"></div>
                    )}
                  </div>
                </div>
              </div>

              {/* 4:30 PM - Existing appointment */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>4:30 PM</div>
                <div className="flex-1">
                  <div className="relative bg-green-100/80 border-l-4 border-green-600 px-3 py-2 shadow-lg backdrop-blur-sm">
                    <div className="text-sm font-semibold text-gray-900">James Taylor</div>
                    <div className="text-xs text-gray-700">Fade + Lineup</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        {autoFitGapEnabled && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5"></div>
              <div>
                <div className="text-sm font-medium text-emerald-300">Smart Gaps Active</div>
                <div className="text-xs text-emerald-400/70 mt-0.5">Available slots glow green during appointment creation</div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderAddPromptsPreview = () => {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Add Prompts</h3>
          <p className={`text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>Show clickable prompts in empty slots</p>
        </div>

        {/* Toggle Control */}
        <div className={`rounded-xl px-6 py-4 border ${isDarkMode ? 'bg-[#1a1f2e] border-white/10' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-sm font-medium ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Show Add Prompts</div>
              <div className={`text-xs mt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>Display "+ Add appointment" in empty time slots</div>
            </div>
            <button
              onClick={() => setShowAddAppointmentPrompts(!showAddAppointmentPrompts)}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                showAddAppointmentPrompts ? 'bg-sky-400' : (isDarkMode ? 'bg-white/20' : 'bg-gray-300')
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform shadow-md ${
                  showAddAppointmentPrompts ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Live Calendar Preview */}
        <div className={`rounded-2xl overflow-hidden border shadow-2xl ${isDarkMode ? 'bg-[#1a1f2e] border-white/10' : 'bg-white border-gray-200'}`}>
          {/* Calendar Header */}
          <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-white/10 bg-[#232938]' : 'border-gray-200 bg-gray-50'}`}>
            <div className={`text-sm font-medium ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Today · Calendar View</div>
          </div>

          {/* Timeline */}
          <div className="p-6">
            <div className="space-y-4">
              {/* 12:00 PM - Existing appointment */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>12:00 PM</div>
                <div className="flex-1">
                  <div className="relative bg-sky-100/80 border-l-4 border-sky-400 px-3 py-2 shadow-lg backdrop-blur-sm">
                    <div className="text-sm font-semibold text-gray-900">David Kim</div>
                    <div className="text-xs text-gray-700">Men's Haircut</div>
                  </div>
                </div>
              </div>

              {/* 1:00 PM - Empty slot with prompt */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>1:00 PM</div>
                <div className="flex-1">
                  <div 
                    className={`relative px-3 py-2 transition-all duration-300 ${

                      showAddAppointmentPrompts
                        ? (isDarkMode ? 'border-2 border-dashed border-sky-400/40 bg-transparent hover:bg-sky-400/5 cursor-pointer group' : 'border-2 border-dashed border-sky-400/40 bg-transparent hover:bg-sky-400/5 cursor-pointer group')
                        : (isDarkMode ? 'border border-dashed border-white/10 bg-transparent' : 'border border-dashed border-gray-200 bg-transparent')
                    }`}
                  >
                    {showAddAppointmentPrompts ? (
                      <div className="flex items-center justify-center gap-2 text-sky-400 group-hover:text-sky-300 transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="text-sm font-medium">Add appointment here</span>
                      </div>
                    ) : (
                      <div className="h-5"></div>
                    )}
                  </div>
                </div>
              </div>

              {/* 2:00 PM - Existing appointment */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>2:00 PM</div>
                <div className="flex-1">
                  <div className="relative bg-sky-100/80 border-l-4 border-sky-400 px-3 py-2 shadow-lg backdrop-blur-sm">
                    <div className="text-sm font-semibold text-gray-900">Sarah Mitchell</div>
                    <div className="text-xs text-gray-700">Color Treatment</div>
                  </div>
                </div>
              </div>

              {/* 3:30 PM - Empty slot with prompt */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>3:30 PM</div>
                <div className="flex-1">
                  <div 
                    className={`relative px-3 py-2 transition-all duration-300 ${
                      showAddAppointmentPrompts
                        ? (isDarkMode ? 'border-2 border-dashed border-sky-400/40 bg-transparent hover:bg-sky-400/5 cursor-pointer group' : 'border-2 border-dashed border-sky-400/40 bg-transparent hover:bg-sky-400/5 cursor-pointer group')
                        : (isDarkMode ? 'border border-dashed border-white/10 bg-transparent' : 'border border-dashed border-gray-200 bg-transparent')
                    }`}
                  >
                    {showAddAppointmentPrompts ? (
                      <div className="flex items-center justify-center gap-2 text-sky-400 group-hover:text-sky-300 transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="text-sm font-medium">Add appointment here</span>
                      </div>
                    ) : (
                      <div className="h-5"></div>
                    )}
                  </div>
                </div>
              </div>

              {/* 4:30 PM - Existing appointment */}
              <div className="flex gap-4">
                <div className={`w-16 flex-shrink-0 text-xs pt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>4:30 PM</div>
                <div className="flex-1">
                  <div className="relative bg-green-100/80 border-l-4 border-green-600 px-3 py-2 shadow-lg backdrop-blur-sm">
                    <div className="text-sm font-semibold text-gray-900">James Taylor</div>
                    <div className="text-xs text-gray-700">Fade + Lineup</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className={`rounded-xl px-4 py-3 border transition-all ${
          showAddAppointmentPrompts
            ? 'bg-sky-400/10 border-sky-400/30'
            : (isDarkMode ? 'bg-white/5 border-white/10' : 'bg-gray-100 border-gray-200')
        }`}>
          <div className="flex items-start gap-3">
            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 ${
              showAddAppointmentPrompts ? 'bg-sky-400' : (isDarkMode ? 'bg-white/40' : 'bg-gray-400')
            }`}></div>
            <div>
              <div className={`text-sm font-medium ${
                showAddAppointmentPrompts ? 'text-sky-300' : (isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600')
              }`}>
                {showAddAppointmentPrompts ? 'Prompts Visible' : 'Prompts Hidden'}
              </div>
              <div className={`text-xs mt-0.5 ${
                showAddAppointmentPrompts ? 'text-sky-400/70' : (isDarkMode ? 'text-white/40' : 'text-gray-500')
              }`}>
                {showAddAppointmentPrompts
                  ? 'Empty slots show helpful prompts to add appointments'
                  : 'Empty slots remain clean and minimal'
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`fixed inset-0 z-[70] flex ${isDarkMode ? 'bg-[#1a1f2e]' : 'bg-gray-50'}`}>
      {/* Left Sidebar - Slim Navigation */}
      <div className={`w-64 border-r flex flex-col ${isDarkMode ? 'border-white/10 bg-[#232938]' : 'border-gray-200 bg-white'}`}>
        {/* Header */}
        <div className={`px-6 py-6 border-b ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
          <h2 className={`text-base font-semibold ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Settings</h2>
          <p className={`text-xs mt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>Calendar appearance</p>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {settingsConfig.map((setting) => {
              const Icon = setting.icon;
              const isActive = selectedSetting === setting.id;
              
              return (
                <button
                  key={setting.id}
                  onClick={() => setSelectedSetting(setting.id)}
                  className={`w-full px-4 py-3 rounded-lg transition-all duration-200 text-left relative ${
                    isActive
                      ? (isDarkMode ? 'bg-white/10' : 'bg-gray-100')
                      : (isDarkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50')
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-sky-400 rounded-r-full"></div>
                  )}
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : (isDarkMode ? 'text-[#9ba3af]' : 'text-gray-500')}`} />
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium ${isActive ? (isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900') : (isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600')}`}>
                        {setting.title}
                      </div>
                      <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>
                        {setting.currentValue}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content - Preview Area */}
      <div className={`flex-1 flex flex-col ${isDarkMode ? 'bg-[#1a1f2e]' : 'bg-gray-50'}`}>
        {/* Top Bar */}
        <div className={`px-4 md:px-8 py-4 md:py-6 border-b flex items-center justify-between ${isDarkMode ? 'border-white/10 bg-[#1a1f2e]' : 'border-gray-200 bg-white'}`}>
          {/* Mobile Back Button */}
          <button 
            onClick={onClose}
            className={`md:hidden p-2 -ml-2 rounded-lg transition-all ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
          >
            <ChevronLeft className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
          </button>

          <div className="flex-1 md:flex-none">
            <h1 className={`text-lg md:text-xl font-semibold ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>Calendar Settings</h1>
            <p className={`hidden md:block text-sm mt-1 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>Customize how your calendar looks and behaves</p>
          </div>

          {/* Desktop Close Button */}
          <button 
            onClick={onClose}
            className={`hidden md:block p-2 rounded-lg transition-all ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
          >
            <X className={`w-5 h-5 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-500'}`} />
          </button>
        </div>

        {/* Scrollable Preview Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-8 py-8">
            {selectedSetting === 'cardStyle' && renderCardStylePreview()}
            {selectedSetting === 'smartGaps' && renderSmartGapsPreview()}
            {selectedSetting === 'addPrompts' && renderAddPromptsPreview()}
          </div>
        </div>
      </div>
    </div>
  );
}