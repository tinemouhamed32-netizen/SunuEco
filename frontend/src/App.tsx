import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useMemo, useState } from 'react';
import LoginPage from './pages/LoginPage';
import CitizenDashboard from './pages/CitizenDashboard';
import AgentDashboard from './pages/AgentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { loginDemoUser } from './services/api';
import type { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = async (email: string, password: string) => {
    const response = await loginDemoUser(email, password);
    setUser(response.user as User);
  };

  const roleRoute = useMemo(() => {
    if (!user) return '/';
    if (user.role === 'citizen') return '/citizen';
    if (user.role === 'agent') return '/agent';
    return '/admin';
  }, [user]);

  return (
    <BrowserRouter>
      <div className="min-h-screen text-slate-900 dark:text-slate-50">
        <Routes>
          <Route path="/" element={user ? <Navigate to={roleRoute} replace /> : <LoginPage onLogin={handleLogin} />} />
          <Route path="/citizen" element={user?.role === 'citizen' ? <CitizenDashboard user={user} /> : <Navigate to={roleRoute} replace />} />
          <Route path="/agent" element={user?.role === 'agent' ? <AgentDashboard user={user} /> : <Navigate to={roleRoute} replace />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard user={user} /> : <Navigate to={roleRoute} replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
