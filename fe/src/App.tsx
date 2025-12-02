import { useState } from 'react';
import { CoachDashboard } from './components/coach-dashboard';
import { AthleteDashboard } from './components/athlete-dashboard';
import { LoginScreen } from './components/login-screen';

type UserRole = 'coach' | 'athlete';

interface User {
  id: string;
  role: UserRole;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (userId: string, role: UserRole) => {
    setCurrentUser({ id: userId, role });
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {currentUser.role === 'coach' ? (
        <CoachDashboard userId={currentUser.id} onLogout={handleLogout} />
      ) : (
        <AthleteDashboard userId={currentUser.id} onLogout={handleLogout} />
      )}
    </div>
  );
}
