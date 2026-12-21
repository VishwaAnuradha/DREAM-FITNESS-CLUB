import { useState, useCallback, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import TrialModal from './components/ui/TrialModal';
import LoginModal from './components/ui/LoginModal';
import Toast from './components/ui/Toast';
import HomePage from './pages/HomePage';
import AdminDashboard from './pages/AdminDashboard';
import { useTheme } from './hooks/useTheme';
import { authApi, getAuthToken, setAuthToken } from './services/api';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [toastState, setToastState] = useState({ visible: false, message: '' });

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash && window.location.hash !== '#home') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    // Restore admin session if valid JWT is stored
    const token = getAuthToken();
    if (token) {
      authApi
        .me()
        .then((admin) => {
          setUser({ ...admin, role: 'admin' });
        })
        .catch(() => {
          setAuthToken('');
        });
    }
  }, []);

  const showToast = useCallback((message) => {
    setToastState({ visible: true, message });
    setTimeout(() => {
      setToastState((prev) => ({ ...prev, visible: false }));
    }, 4000);
  }, []);

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    if (loggedInUser.role === 'admin') {
      setShowAdminDashboard(true);
      showToast('Welcome back, Admin! Dashboard unlocked.');
    } else {
      showToast(`Logged in as MEMBER (${loggedInUser.email})`);
    }
  };

  const handleLogout = () => {
    setAuthToken('');
    setUser(null);
    setShowAdminDashboard(false);
    showToast('Logged out successfully.');
  };

  if (showAdminDashboard && user?.role === 'admin') {
    return (
      <>
        <AdminDashboard
          user={user}
          onBackToSite={() => setShowAdminDashboard(false)}
          onLogout={handleLogout}
          onShowToast={showToast}
        />
        <Toast message={toastState.message} visible={toastState.visible} />
      </>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Ambient Neon Glow Blobs */}
      <div className="fixed top-0 left-1/4 -translate-x-1/2 w-[550px] h-[550px] bg-purple-400/20 dark:bg-purple-600/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-ambient-pulse"></div>
      <div className="fixed top-1/3 right-0 w-[500px] h-[500px] bg-fuchsia-400/15 dark:bg-fuchsia-600/10 rounded-full blur-[160px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-10 left-10 w-[600px] h-[600px] bg-violet-400/15 dark:bg-violet-800/15 rounded-full blur-[180px] pointer-events-none -z-10"></div>

      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenTrial={() => setIsTrialModalOpen(true)}
        user={user}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onLogout={handleLogout}
        onOpenAdminDashboard={() => setShowAdminDashboard(true)}
      />

      <HomePage
        onOpenTrial={() => setIsTrialModalOpen(true)}
        onShowToast={showToast}
      />

      <Footer />

      <TrialModal
        isOpen={isTrialModalOpen}
        onClose={() => setIsTrialModalOpen(false)}
        onSubmitSuccess={showToast}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <Toast message={toastState.message} visible={toastState.visible} />
    </div>
  );
}
