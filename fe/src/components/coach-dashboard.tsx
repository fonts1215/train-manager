import { useState } from 'react';
import { Users, BookOpen, Calendar, History, User, Plus, LogOut } from 'lucide-react';
import { AthleteManagement } from './athlete-management';
import { ExerciseBank } from './exercise-bank';
import { WorkoutCreator } from './workout-creator';
import { AthleteHistory } from './athlete-history';
import { ProfileSettings } from './profile-settings';

interface CoachDashboardProps {
  userId: string;
  onLogout: () => void;
}

type CoachView = 'athletes' | 'exercises' | 'workouts' | 'history' | 'profile';

export function CoachDashboard({ userId, onLogout }: CoachDashboardProps) {
  const [currentView, setCurrentView] = useState<CoachView>('athletes');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'athletes' as CoachView, label: 'Atleti', icon: Users },
    { id: 'exercises' as CoachView, label: 'Banca Esercizi', icon: BookOpen },
    { id: 'workouts' as CoachView, label: 'Schede', icon: Calendar },
    { id: 'history' as CoachView, label: 'Storico', icon: History },
    { id: 'profile' as CoachView, label: 'Profilo', icon: User },
  ];

  const handleMenuClick = (view: CoachView) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen">
      {/* Mobile Header */}
      <div className="md:hidden glass-card p-4 flex justify-between items-center border-0 border-b border-white/30">
        <h1 className="text-gray-900">Dashboard Allenatore</h1>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-gray-600 hover:bg-white/50 rounded-xl transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Sidebar */}
      <div className={`${
        isMobileMenuOpen ? 'block' : 'hidden'
      } md:block w-full md:w-64 glass-sidebar p-4 md:h-screen overflow-y-auto`}>
        <div className="mb-8 hidden md:block">
          <h1 className="text-gray-900">Dashboard Allenatore</h1>
        </div>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentView === item.id
                    ? 'gradient-primary text-white shadow-lg shadow-purple-500/30 scale-105'
                    : 'text-gray-700 hover:bg-white/50 hover:shadow-md'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50/70 hover:shadow-md transition-all mt-4"
          >
            <LogOut className="w-5 h-5" />
            <span>Esci</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {currentView === 'athletes' && <AthleteManagement />}
        {currentView === 'exercises' && <ExerciseBank />}
        {currentView === 'workouts' && <WorkoutCreator />}
        {currentView === 'history' && <AthleteHistory />}
        {currentView === 'profile' && <ProfileSettings userId={userId} />}
      </div>
    </div>
  );
}