import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validate credentials
    if (username === 'Admin' && password === 'Admin123') {
      onLogin();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl flex items-center justify-center gap-20">
        {/* Left Side - Branding */}
        <div className="flex-1 space-y-6 max-w-md">
          <div className="flex items-start gap-4">
            <img 
              src="/KAF-Logo.svg" 
              alt="KATALIS Logo" 
              className="h-20 w-auto flex-shrink-0"
            />
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                KATALIS
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 leading-relaxed">
                KAF Assistive & Tactical Applications<br />
                for Leader and Intelligence System
              </p>
            </div>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 text-base">
            Welcome to KATALIS Portal, Please sign in to continue
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Sign in to your account
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Enter your KAF username and password
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Error Message */}
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-2.5 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Username Field */}
              <div>
                <label 
                  htmlFor="username" 
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="your.username"
                  className="w-full px-4 py-2.5 rounded-lg border-2 border-blue-300 dark:border-gray-600 
                           bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400
                           focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900
                           transition-all duration-200 outline-none"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label 
                  htmlFor="password" 
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 rounded-lg border-2 border-gray-300 dark:border-gray-600 
                             bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900
                             transition-all duration-200 outline-none pr-11"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 px-6 
                           rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 
                           transform hover:scale-[1.01] active:scale-[0.99]
                           transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className="px-5 py-2.5 rounded-lg border-2 border-gray-300 dark:border-gray-600 
                           text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700
                           transition-all duration-200 whitespace-nowrap"
                >
                  Change Password
                </button>
              </div>
            </form>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                © 2025 KAF IT. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
