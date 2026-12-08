import { useState } from 'react';
import './App.css';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import TestScreen from './components/TestScreen';
import ResultScreen from './components/ResultScreen';
import AdminAddQuestion from './components/AdminAddQuestion';

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [view, setView] = useState('dashboard');
  const [activeResult, setActiveResult] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setActiveResult(null);
    setView('dashboard');
    setUser(null);
  };

  const handleLoginSuccess = (loggedInUser) => {
    setActiveResult(null);
    setView('dashboard');
    setUser(loggedInUser);
  };

  if (!user) return <Auth onLogin={handleLoginSuccess} />;

  return (
    <>
      {view === 'dashboard' && (
        <Dashboard
          user={user}
          onStartTest={() => setView('test')}
          onViewResult={(res) => {
            setActiveResult(res);
            setView('result');
          }}
          onOpenAdmin={() => setView('admin')}
          onLogout={handleLogout}
        />
      )}
      {view === 'test' && (
        <TestScreen
          onFinish={(res) => {
            setActiveResult(res);
            setView('result');
          }}
          onCancel={() => setView('dashboard')}
        />
      )}
      {view === 'result' && (
        <ResultScreen result={activeResult} onBack={() => setView('dashboard')} />
      )}
      {view === 'admin' && <AdminAddQuestion onBack={() => setView('dashboard')} />}
    </>
  );
}