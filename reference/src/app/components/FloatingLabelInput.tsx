import React from 'react';

interface FloatingLabelInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  required?: boolean;
  step?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  className?: string;
}

export function FloatingLabelInput({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder,
  icon,
  required = false,
  step,
  onFocus,
  onBlur,
  className = ''
}: FloatingLabelInputProps) {
  const [isFocused, setIsFocused] = React.useState(false);
  const hasValue = value && value.length > 0;
  const isActive = isFocused || hasValue;

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative group">
        {icon && (
          <div className={`absolute left-4 z-10 transition-all duration-200 pointer-events-none ${
            isActive ? 'top-8 text-purple-300' : 'top-1/2 -translate-y-1/2 text-purple-400'
          }`}>
            {icon}
          </div>
        )}
        
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={isActive ? placeholder : ''}
          step={step}
          className={`w-full ${icon ? 'pl-11' : 'pl-4'} pr-4 ${isActive ? 'pt-7 pb-2' : 'py-3.5'} bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 focus:bg-white/10 text-white placeholder:text-gray-500 text-sm transition-all duration-200 backdrop-blur-sm`}
        />
        
        <label className={`absolute ${icon ? 'left-11' : 'left-4'} transition-all duration-200 pointer-events-none select-none ${
          isActive 
            ? 'top-2 text-[10px] text-purple-300 font-bold tracking-wide uppercase' 
            : 'top-1/2 -translate-y-1/2 text-sm text-gray-400'
        }`}>
          {label} {required && !isActive && <span className="text-purple-400">*</span>}
        </label>
      </div>
    </div>
  );
}

interface FloatingLabelSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  className?: string;
  isDark?: boolean;
  isAbsolute?: boolean;
}

export function FloatingLabelSelect({ 
  label, 
  value, 
  onChange, 
  options,
  required = false,
  className = '',
  isDark = false,
  isAbsolute = false
}: FloatingLabelSelectProps) {
  const [isFocused, setIsFocused] = React.useState(false);
  const hasValue = value && value.length > 0;
  const isActive = isFocused || hasValue;

  return (
    <div className={`relative ${className}`}>
      <div className="relative group">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full pl-4 pr-10 pt-6 pb-2 border rounded-xl focus:outline-none focus:ring-2 text-sm transition-all duration-200 cursor-pointer backdrop-blur-sm appearance-none ${
            isDark 
              ? (isAbsolute ? 'bg-white/5 border-white/10 text-white focus:ring-white/30 focus:border-white/20' : 'bg-white/5 border-white/10 text-white focus:ring-purple-500/50 focus:border-purple-500/50') 
              : 'bg-white border-gray-300 text-gray-900 focus:ring-gray-900 focus:border-gray-900'
          }`}
        >
          <option value="" className={isDark ? 'bg-gray-800 text-gray-400' : 'bg-white text-gray-400'} disabled hidden></option>
          {options.map(option => (
            <option key={option.value} value={option.value} className={isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}>
              {option.label}
            </option>
          ))}
        </select>
        
        <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${
          isActive 
            ? `top-1.5 text-[10px] font-bold tracking-wide uppercase ${isDark ? 'text-purple-300' : 'text-gray-600'}` 
            : `top-1/2 -translate-y-1/2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`
        }`}>
          {label} {required && !isActive && '*'}
        </label>

        {/* Custom dropdown arrow */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg className={`w-4 h-4 ${isDark ? 'text-purple-400' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

interface FloatingLabelTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  className?: string;
}

export function FloatingLabelTextarea({ 
  label, 
  value, 
  onChange, 
  placeholder,
  required = false,
  rows = 4,
  className = ''
}: FloatingLabelTextareaProps) {
  const [isFocused, setIsFocused] = React.useState(false);
  const hasValue = value && value.length > 0;
  const isActive = isFocused || hasValue;

  return (
    <div className={`relative ${className}`}>
      <div className="relative group">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={isActive ? placeholder : ''}
          rows={rows}
          className={`w-full pl-4 pr-4 pt-6 pb-2 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 focus:bg-white/10 text-white placeholder:text-gray-500 text-sm transition-all duration-200 backdrop-blur-sm resize-none peer`}
        />
        
        <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${
          isActive 
            ? 'top-1.5 text-[10px] text-purple-300 font-bold tracking-wide uppercase' 
            : 'top-4 text-sm text-gray-400'
        }`}>
          {label} {required && !isActive && '*'}
        </label>
      </div>
    </div>
  );
}