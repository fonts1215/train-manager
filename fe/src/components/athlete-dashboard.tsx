import { useState } from 'react';
import { Calendar, User, LogOut, TrendingUp } from 'lucide-react';
import { TodayWorkouts } from './today-workouts';
import { ProfileSettings } from './profile-settings';
import { AthleteStatistics } from './athlete-statistics';

interface AthleteDashboardProps {
  userId: string;
  onLogout: () => void;
}

type AthleteView = 'workouts' | 'statistics' | 'profile';

export function AthleteDashboard({ userId, onLogout }: AthleteDashboardProps) {
  const [currentView, setCurrentView] = useState<AthleteView>('workouts');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'workouts' as AthleteView, label: 'Allenamenti', icon: Calendar },
    { id: 'statistics' as AthleteView, label: 'Statistiche', icon: TrendingUp },
    { id: 'profile' as AthleteView, label: 'Profilo', icon: User },
  ];

  const handleMenuClick = (view: AthleteView) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen">
      {/* Mobile Header */}
      <div className="md:hidden glass-card p-4 flex justify-between items-center border-0 border-b border-white/30">
        <h1 className="text-gray-900">Dashboard Atleta</h1>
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
          <h1 className="text-gray-900">Dashboard Atleta</h1>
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
        {currentView === 'workouts' && <TodayWorkouts userId={userId} />}
        {currentView === 'statistics' && <AthleteStatistics userId={userId} />}
        {currentView === 'profile' && <ProfileSettings userId={userId} />}
      </div>
    </div>
  );
}