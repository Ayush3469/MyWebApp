import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ServicesPage } from './pages/ServicesPage';
import { ClientDashboard } from './components/dashboard/client/ClientDashboard';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  const { user, isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={
        <>
          <Header />
          <main>
            <HomePage />
          </main>
          <Footer />
        </>
      } />
      
      <Route path="/services" element={
        <>
          <Header />
          <main>
            <ServicesPage />
          </main>
          <Footer />
        </>
      } />

      <Route path="/login" element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
      } />
      
      <Route path="/register" element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <RegisterPage />
      } />

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Header />
          {user?.role === 'admin' ? (
            <div className="min-h-screen bg-gray-900 pt-16 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-white mb-4">Admin Dashboard</h1>
                <p className="text-gray-400">Admin dashboard coming soon...</p>
              </div>
            </div>
          ) : (
            <ClientDashboard />
          )}
        </ProtectedRoute>
      } />

      <Route path="/admin" element={
        <ProtectedRoute>
          <Header />
          <div className="min-h-screen bg-gray-900 pt-16 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white mb-4">Admin Dashboard</h1>
              <p className="text-gray-400">Full admin panel coming soon...</p>
            </div>
          </div>
        </ProtectedRoute>
      } />

      {/* Placeholder routes */}
      <Route path="/education" element={
        <>
          <Header />
          <div className="min-h-screen bg-gray-900 pt-16 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white mb-4">Education Center</h1>
              <p className="text-gray-400">LMS and training modules coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      } />

      <Route path="/team" element={
        <>
          <Header />
          <div className="min-h-screen bg-gray-900 pt-16 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white mb-4">Our Team</h1>
              <p className="text-gray-400">Team profiles coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      } />

      <Route path="/contact" element={
        <>
          <Header />
          <div className="min-h-screen bg-gray-900 pt-16 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white mb-4">Contact Us</h1>
              <p className="text-gray-400">Contact form and support coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      } />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-900">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;