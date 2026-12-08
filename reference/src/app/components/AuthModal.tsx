import React from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
  isBusiness?: boolean;
  onBusinessLogin?: (email: string) => void;
}

export function AuthModal({ isOpen, onClose, initialMode = 'signin', isBusiness = false, onBusinessLogin }: AuthModalProps) {
  const [mode, setMode] = React.useState<'signin' | 'signup'>(initialMode);
  const [step, setStep] = React.useState<'email' | 'password'>('email');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  // Generate random 8-character password
  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // Pre-fill business login credentials
  React.useEffect(() => {
    if (isOpen && isBusiness) {
      setEmail('fernandojoseerazo@gmail.com');
      setPassword(generateRandomPassword());
    }
  }, [isOpen, isBusiness]);

  // Reset state when modal closes
  React.useEffect(() => {
    if (!isOpen) {
      setStep('email');
      if (!isBusiness) {
        setEmail('');
        setPassword('');
      }
      setMode(initialMode);
    }
  }, [isOpen, initialMode, isBusiness]);

  // Disable scrolling when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleEmailNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStep('password');
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // For business login, route to the correct dashboard
    if (isBusiness && onBusinessLogin) {
      onBusinessLogin(email.toLowerCase());
    }
    
    onClose();
  };

  const toggleMode = () => {
    setMode(mode === 'signin' ? 'signup' : 'signin');
    setStep('email');
    setEmail('');
    setPassword('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md">
        {/* Modal Card */}
        <div className="relative bg-white dark:bg-slate-700 rounded-3xl shadow-2xl dark:shadow-none p-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {step === 'email' ? (
            // Step 1: Email Entry
            <div>
              {/* Header */}
              <div className="text-center mb-8">
                {isBusiness && (
                  <p className="text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3">
                    skovery - for businesses
                  </p>
                )}
                <h2 className="text-3xl tracking-tight mb-2 text-gray-900 dark:text-white">
                  {mode === 'signin' ? 'Welcome back' : 'Create account'}
                </h2>
                <p className="text-gray-600 dark:text-slate-300">
                  {mode === 'signin' 
                    ? 'Sign in to continue to skovery.' 
                    : 'Join skovery. to get started'}
                </p>
              </div>

              {/* Social Login Buttons */}
              <div className="space-y-3 mb-6">
                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-500 bg-gray-50 dark:bg-slate-600 hover:bg-gray-100 dark:hover:bg-slate-550 text-gray-700 dark:text-slate-100 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="text-sm">Continue with Google</span>
                </button>

                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-500 bg-gray-50 dark:bg-slate-600 hover:bg-gray-100 dark:hover:bg-slate-550 text-gray-700 dark:text-slate-100 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <span className="text-sm">Continue with Apple</span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200 dark:border-slate-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white dark:bg-slate-700 text-gray-500 dark:text-slate-400">or</span>
                </div>
              </div>

              {/* Email Form */}
              <form onSubmit={handleEmailNext}>
                <div className="mb-6">
                  <label htmlFor="email" className="block text-sm mb-2 text-gray-700 dark:text-slate-300">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-500 bg-white dark:bg-slate-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 dark:focus:ring-sky-400/50 transition-all"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-xl py-6 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-gray-900 border-0 transition-all"
                >
                  {mode === 'signin' ? 'Sign in' : 'Create account'}
                </Button>
              </form>

              {/* Toggle Mode */}
              <div className="mt-6 text-center text-sm text-gray-600 dark:text-slate-300">
                {mode === 'signin' ? (
                  <>
                    Need an account?{' '}
                    <button
                      onClick={toggleMode}
                      className="text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Sign up
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      onClick={toggleMode}
                      className="text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            // Step 2: Password Entry
            <div>
              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl tracking-tight mb-2 text-gray-900 dark:text-white">
                  {mode === 'signin' ? 'Enter password' : 'Create password'}
                </h2>
                <p className="text-gray-600 dark:text-slate-300">
                  {email}
                </p>
                <button
                  onClick={() => setStep('email')}
                  className="text-sm text-sky-600 dark:text-sky-400 hover:underline mt-1"
                >
                  Change email
                </button>
              </div>

              {/* Password Form */}
              <form onSubmit={handlePasswordSubmit}>
                <div className="mb-6">
                  <label htmlFor="password" className="block text-sm mb-2 text-gray-700 dark:text-slate-300">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-500 bg-white dark:bg-slate-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 dark:focus:ring-sky-400/50 transition-all"
                    placeholder={mode === 'signin' ? 'Enter your password' : 'Create a password'}
                    required
                    minLength={8}
                  />
                  {mode === 'signup' && (
                    <p className="text-xs text-gray-500 dark:text-slate-400 mt-2">
                      Must be at least 8 characters
                    </p>
                  )}
                </div>

                {mode === 'signin' && (
                  <div className="mb-6 text-right">
                    <button
                      type="button"
                      className="text-sm text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full rounded-xl py-6 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-gray-900 border-0 transition-all"
                >
                  {mode === 'signin' ? 'Sign in' : 'Create account'}
                </Button>
              </form>

              {/* Toggle Mode */}
              <div className="mt-6 text-center text-sm text-gray-600 dark:text-slate-300">
                {mode === 'signin' ? (
                  <>
                    Need an account?{' '}
                    <button
                      onClick={toggleMode}
                      className="text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Sign up
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      onClick={toggleMode}
                      className="text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}