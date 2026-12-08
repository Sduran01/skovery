import React from 'react';
import { X, User, Mail, Phone, MapPin, Lock, ChevronLeft } from 'lucide-react';
import { FloatingLabelInput, FloatingLabelTextarea } from './FloatingLabelInput';

interface ProfileSettingsViewProps {
  onClose: () => void;
  isDarkMode: boolean;
  themeMode: 'light' | 'dark' | 'absolute';
}

export function ProfileSettingsView({
  onClose,
  isDarkMode,
  themeMode
}: ProfileSettingsViewProps) {
  const isDark = themeMode === 'dark' || themeMode === 'absolute';
  const isAbsolute = themeMode === 'absolute';

  // Profile state
  const [name, setName] = React.useState('Fernando Martinez');
  const [email, setEmail] = React.useState('fernando@skovery.com');
  const [phone, setPhone] = React.useState('+1 (555) 123-4567');
  const [location, setLocation] = React.useState('Miami, FL');
  const [bio, setBio] = React.useState('Professional stylist specializing in modern cuts and color treatments.');

  return (
    <div className={`fixed inset-0 z-[200] flex flex-col ${
      isDark ? (isAbsolute ? 'bg-black' : 'bg-[#1a1f2e]') : 'bg-white'
    }`}>
      {/* Header */}
      <div className={`px-4 md:px-6 py-4 md:py-5 border-b flex items-center justify-between ${
        isDark ? (isAbsolute ? 'border-white/10' : 'border-white/10') : 'border-gray-200'
      }`}>
        {/* Mobile Back Button */}
        <button
          onClick={onClose}
          className={`md:hidden p-2 -ml-2 rounded-lg transition-all ${
            isDark ? (isAbsolute ? 'hover:bg-white/10' : 'hover:bg-white/10') : 'hover:bg-gray-100'
          }`}
        >
          <ChevronLeft className={`w-5 h-5 ${
            isDark ? (isAbsolute ? 'text-white' : 'text-white') : 'text-gray-900'
          }`} />
        </button>

        <div className="flex items-center gap-3">
          <div className={`hidden md:block p-2.5 rounded-xl ${
            isDark ? (isAbsolute ? 'bg-sky-500/20' : 'bg-sky-500/20') : 'bg-sky-100'
          }`}>
            <User className={`w-6 h-6 ${
              isDark ? (isAbsolute ? 'text-sky-400' : 'text-sky-400') : 'text-sky-600'
            }`} />
          </div>
          <div>
            <h2 className={`text-lg md:text-xl font-semibold ${
              isDark ? (isAbsolute ? 'text-white' : 'text-white') : 'text-gray-900'
            }`}>
              Profile Settings
            </h2>
            <p className={`hidden md:block text-sm ${
              isDark ? (isAbsolute ? 'text-gray-400' : 'text-gray-400') : 'text-gray-600'
            }`}>
              Edit your personal information
            </p>
          </div>
        </div>

        {/* Desktop Close Button */}
        <button
          onClick={onClose}
          className={`hidden md:block p-2 rounded-lg transition-all ${
            isDark ? (isAbsolute ? 'hover:bg-white/10' : 'hover:bg-white/10') : 'hover:bg-gray-100'
          }`}
        >
          <X className={`w-5 h-5 ${
            isDark ? (isAbsolute ? 'text-gray-400' : 'text-gray-400') : 'text-gray-600'
          }`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wide mb-4 ${
              isDark ? (isAbsolute ? 'text-gray-400' : 'text-gray-400') : 'text-gray-600'
            }`}>
              Basic Information
            </h3>
            <div className="space-y-4">
              <FloatingLabelInput
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<User className="w-4 h-4" />}
                isDarkMode={isDarkMode}
              />
              <FloatingLabelInput
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="w-4 h-4" />}
                isDarkMode={isDarkMode}
              />
              <FloatingLabelInput
                label="Phone Number"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                icon={<Phone className="w-4 h-4" />}
                isDarkMode={isDarkMode}
              />
              <FloatingLabelInput
                label="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                icon={<MapPin className="w-4 h-4" />}
                isDarkMode={isDarkMode}
              />
            </div>
          </div>

          {/* Bio */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wide mb-4 ${
              isDark ? (isAbsolute ? 'text-gray-400' : 'text-gray-400') : 'text-gray-600'
            }`}>
              Bio
            </h3>
            <FloatingLabelTextarea
              label="About You"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              isDarkMode={isDarkMode}
            />
          </div>

          {/* Password Section */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wide mb-4 ${
              isDark ? (isAbsolute ? 'text-gray-400' : 'text-gray-400') : 'text-gray-600'
            }`}>
              Password & Security
            </h3>
            <button
              className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
                isDark 
                  ? (isAbsolute ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05]' : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05]')
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  isDark ? (isAbsolute ? 'bg-amber-500/20' : 'bg-amber-500/20') : 'bg-amber-100'
                }`}>
                  <Lock className={`w-5 h-5 ${
                    isDark ? (isAbsolute ? 'text-amber-400' : 'text-amber-400') : 'text-amber-600'
                  }`} />
                </div>
                <div className="text-left">
                  <p className={`font-medium ${
                    isDark ? (isAbsolute ? 'text-white' : 'text-white') : 'text-gray-900'
                  }`}>
                    Change Password
                  </p>
                  <p className={`text-sm ${
                    isDark ? (isAbsolute ? 'text-gray-400' : 'text-gray-400') : 'text-gray-600'
                  }`}>
                    Last changed 30 days ago
                  </p>
                </div>
              </div>
              <span className={`text-sm font-medium ${
                isDark ? (isAbsolute ? 'text-sky-400' : 'text-sky-400') : 'text-sky-600'
              }`}>
                Update
              </span>
            </button>
          </div>

          {/* Save Button */}
          <div className={`pt-4 border-t ${
            isDark ? (isAbsolute ? 'border-white/10' : 'border-white/10') : 'border-gray-200'
          }`}>
            <button
              onClick={onClose}
              className="w-full px-4 py-3 rounded-xl font-medium transition-all bg-sky-500 text-white hover:bg-sky-600"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}