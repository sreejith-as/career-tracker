import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import BoardPage from './pages/BoardPage';
import ResumesPage from './pages/ResumesPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import Navbar from './components/Navbar';
import NotificationList from './components/NotificationList';

function ProtectedRoute({ children }) {
  const { user, loading, preferences } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  // Check if user should be redirected to their preferred default view
  const location = useLocation();
  if (location.pathname === '/dashboard' && preferences.defaultView !== 'dashboard') {
    const redirectMap = {
      'board': '/board',
      'analytics': '/analytics',
      'resumes': '/resumes'
    };
    const redirectPath = redirectMap[preferences.defaultView];
    if (redirectPath) {
      return <Navigate to={redirectPath} replace />;
    }
  }
  
  return children;
}

function AppLayout({ children }) {
  const { user, preferences } = useAuth();
  
  // Only show navbar for authenticated users on protected routes
  const location = useLocation();
  const isPublicRoute = ['/', '/login', '/register'].includes(location.pathname);
  
  // Apply theme to body
  React.useEffect(() => {
    if (user && preferences.theme) {
      if (preferences.theme === 'dark') {
        document.body.classList.add('dark');
      } else if (preferences.theme === 'light') {
        document.body.classList.remove('dark');
      } else if (preferences.theme === 'system') {
        // Check system preference
        const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (isDarkMode) {
          document.body.classList.add('dark');
        } else {
          document.body.classList.remove('dark');
        }
      }
    }
  }, [user, preferences.theme]);
  
  if (!user || isPublicRoute) {
    return children;
  }
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      preferences.theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 to-blue-900' 
        : 'bg-gradient-to-br from-gray-50 to-blue-50'
    }`}>
      <Navbar />
      <main className="pt-16">
        {children}
      </main>
      <NotificationList />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <AppLayout>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } />
              <Route path="/board" element={
                <ProtectedRoute>
                  <BoardPage />
                </ProtectedRoute>
              } />
              <Route path="/resumes" element={
                <ProtectedRoute>
                  <ResumesPage />
                </ProtectedRoute>
              } />
              <Route path="/analytics" element={
                <ProtectedRoute>
                  <AnalyticsPage />
                </ProtectedRoute>
              } />
              <Route path="/settings" element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              } />
            </Routes>
          </AppLayout>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;