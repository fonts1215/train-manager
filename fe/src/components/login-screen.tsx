import { useState } from 'react';
import { Dumbbell, Users, User as UserIcon, Mail, Lock } from 'lucide-react';
import { mockProfiles } from '../lib/mock-data';

interface LoginScreenProps {
  onLogin: (userId: string, role: 'coach' | 'athlete') => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [selectedRole, setSelectedRole] = useState<'coach' | 'athlete'>('athlete');
  const [email, setEmail] = useState('');

  const handleLogin = () => {
    // Mock login - in produzione verificherebbe le credenziali
    if (selectedRole === 'coach') {
      onLogin('coach-1', 'coach');
    } else {
      onLogin('athlete-1', 'athlete');
    }
  };

  const handleQuickLogin = (userId: string, role: 'coach' | 'athlete') => {
    onLogin(userId, role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8 floating">
          <div className="inline-flex items-center justify-center w-20 h-20 glass-card rounded-full mb-4 shadow-2xl">
            <Dumbbell className="w-10 h-10 text-purple-600" />
          </div>
          <h1 className="text-white mb-2">Trainer App</h1>
          <p className="text-blue-100">Gestione allenamenti atleti</p>
        </div>

        {/* Login Card */}
        <div className="glass-card rounded-2xl shadow-2xl p-6 md:p-8 mb-6">
          <h2 className="text-gray-900 mb-6">Accedi</h2>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-3">Tipo di Account</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSelectedRole('athlete')}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  selectedRole === 'athlete'
                    ? 'gradient-primary text-white shadow-lg shadow-purple-500/30 scale-105 border-transparent'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow-md bg-white/50'
                }`}
              >
                <UserIcon className="w-6 h-6" />
                <span>Atleta</span>
              </button>
              <button
                onClick={() => setSelectedRole('coach')}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  selectedRole === 'coach'
                    ? 'gradient-primary text-white shadow-lg shadow-purple-500/30 scale-105 border-transparent'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow-md bg-white/50'
                }`}
              >
                <Users className="w-6 h-6" />
                <span>Allenatore</span>
              </button>
            </div>
          </div>

          {/* Email Input */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input w-full pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="email@example.com"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                className="glass-input w-full pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full py-3 gradient-primary text-white rounded-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all shadow-lg"
          >
            Accedi
          </button>

          <div className="text-center mt-4">
            <a href="#" className="text-purple-600 hover:text-purple-700 text-sm transition-colors">
              Password dimenticata?
            </a>
          </div>
        </div>

        {/* Quick Access (Demo) */}
        <div className="glass-card rounded-2xl p-4 border border-white/40">
          <p className="text-gray-700 text-sm mb-3 text-center">Accesso rapido demo:</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => handleQuickLogin('athlete-1', 'athlete')}
              className="flex-1 px-4 py-2 bg-white/40 hover:bg-white/60 text-gray-800 rounded-xl transition-all text-sm shadow-md hover:shadow-lg"
            >
              Entra come Atleta
            </button>
            <button
              onClick={() => handleQuickLogin('coach-1', 'coach')}
              className="flex-1 px-4 py-2 bg-white/40 hover:bg-white/60 text-gray-800 rounded-xl transition-all text-sm shadow-md hover:shadow-lg"
            >
              Entra come Allenatore
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}