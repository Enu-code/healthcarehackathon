import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import SignInPage from './pages/SignInPage';
import DashboardPage from './pages/DashboardPage';
import ReportAnalyzerPage from './pages/ReportAnalyzerPage';
import PrescriptionDecoderPage from './pages/PrescriptionDecoderPage';
import SkinAnalyzerPage from './pages/SkinAnalyzerPage';
import HealthSummaryPage from './pages/HealthSummaryPage';

export default function App() {
  const [appState, setAppState] = useState('landing'); // 'landing', 'signin', 'dashboard'
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [prescriptions, setPrescriptions] = useState([]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleGetStarted = () => {
    setAppState('signin');
    window.scrollTo(0, 0);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setAppState('dashboard');
    setCurrentPage('dashboard');
    window.scrollTo(0, 0);
    console.log(`✅ Logged in as ${userData.name}`);
  };

  const handleLogout = () => {
    setUser(null);
    setAppState('landing');
    setPrescriptions([]);
    setCurrentPage('dashboard');
    console.log('✅ Logged out');
    window.scrollTo(0, 0);
  };

  const addPrescription = (prescriptionData) => {
    const newPrescription = {
      ...prescriptionData,
      date: new Date().toLocaleString()
    };
    setPrescriptions(prev => [newPrescription, ...prev]);
    console.log('✅ Prescription added to history:', newPrescription);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} user={user} prescriptions={prescriptions} />;
      case 'report':
        return <ReportAnalyzerPage onNavigate={handleNavigate} />;
      case 'prescription':
        return <PrescriptionDecoderPage onNavigate={handleNavigate} onAddPrescription={addPrescription} />;
      case 'skin':
        return <SkinAnalyzerPage onNavigate={handleNavigate} />;
      case 'summary':
        return <HealthSummaryPage onNavigate={handleNavigate} />;
      default:
        return <DashboardPage onNavigate={handleNavigate} user={user} prescriptions={prescriptions} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-white text-text-primary font-body">
      {/* Landing Page */}
      {appState === 'landing' && (
        <LandingPage onGetStarted={handleGetStarted} />
      )}

      {/* Sign In Page */}
      {appState === 'signin' && (
        <SignInPage onLoginSuccess={handleLoginSuccess} />
      )}

      {/* Dashboard */}
      {appState === 'dashboard' && user && (
        <>
          {/* Navigation Header */}
          <header className="bg-white/80 backdrop-blur-lg border-b border-border-warm sticky top-0 z-50 transition-all duration-200">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
              <button
                onClick={() => handleNavigate('dashboard')}
                className="flex items-center space-x-2 text-xl font-extrabold tracking-wider text-accent hover:text-accent-dark transition-all duration-200 font-heading active-scale-down"
              >
                <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(201,169,110,0.3)]">🏥</span>
                <span className="bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent">MediScan AI</span>
              </button>

              <nav className="hidden md:flex items-center space-x-4">
                <button
                  onClick={() => handleNavigate('dashboard')}
                  className={`px-3 py-2 rounded-lg transition-all duration-200 font-medium font-heading active-scale-down flex items-center gap-1.5 ${
                    currentPage === 'dashboard'
                      ? 'bg-accent/10 text-accent border border-accent/20 active-accent-glow'
                      : 'text-text-muted hover:text-text-primary hover:bg-black/5 border border-transparent'
                  }`}
                >
                  <span>🏠 Dashboard</span>
                  {currentPage === 'dashboard' && <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse active-accent-glow"></span>}
                </button>
                <button
                  onClick={() => handleNavigate('report')}
                  className={`px-3 py-2 rounded-lg transition-all duration-200 font-medium font-heading active-scale-down flex items-center gap-1.5 ${
                    currentPage === 'report'
                      ? 'bg-accent/10 text-accent border border-accent/20 active-accent-glow'
                      : 'text-text-muted hover:text-text-primary hover:bg-black/5 border border-transparent'
                  }`}
                >
                  <span>📋 Reports</span>
                  {currentPage === 'report' && <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse active-accent-glow"></span>}
                </button>
                <button
                  onClick={() => handleNavigate('prescription')}
                  className={`px-3 py-2 rounded-lg transition-all duration-200 font-medium font-heading active-scale-down flex items-center gap-1.5 ${
                    currentPage === 'prescription'
                      ? 'bg-accent/10 text-accent border border-accent/20 active-accent-glow'
                      : 'text-text-muted hover:text-text-primary hover:bg-black/5 border border-transparent'
                  }`}
                >
                  <span>💊 Prescriptions</span>
                  {currentPage === 'prescription' && <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse active-accent-glow"></span>}
                </button>
                <button
                  onClick={() => handleNavigate('skin')}
                  className={`px-3 py-2 rounded-lg transition-all duration-200 font-medium font-heading active-scale-down flex items-center gap-1.5 ${
                    currentPage === 'skin'
                      ? 'bg-accent/10 text-accent border border-accent/20 active-accent-glow'
                      : 'text-text-muted hover:text-text-primary hover:bg-black/5 border border-transparent'
                  }`}
                >
                  <span>🧴 Skin</span>
                  {currentPage === 'skin' && <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse active-accent-glow"></span>}
                </button>
                <button
                  onClick={() => handleNavigate('summary')}
                  className={`px-3 py-2 rounded-lg transition-all duration-200 font-medium font-heading active-scale-down flex items-center gap-1.5 ${
                    currentPage === 'summary'
                      ? 'bg-accent/10 text-accent border border-accent/20 active-accent-glow'
                      : 'text-text-muted hover:text-text-primary hover:bg-black/5 border border-transparent'
                  }`}
                >
                  <span>📊 Summary</span>
                  {currentPage === 'summary' && <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse active-accent-glow"></span>}
                </button>
              </nav>

              {/* User Info and Logout */}
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-text-primary font-heading">Welcome, {user.name}</p>
                  <p className="text-xs text-text-muted font-mono">{user.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-danger-red hover:bg-red-700 text-white font-bold h-10 px-4 rounded-xl transition-all duration-200 active-scale-down font-body text-sm"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Mobile Menu - Frosted Glass Floating Bottom Tab Bar */}
            <div className="md:hidden fixed bottom-4 left-4 right-4 bg-white/90 backdrop-blur-xl border border-border-warm px-6 py-3.5 flex justify-between items-center rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] z-50">
              <button
                onClick={() => handleNavigate('dashboard')}
                className={`flex flex-col items-center gap-1 transition-all duration-200 active-scale-down ${
                  currentPage === 'dashboard' ? 'text-accent scale-105' : 'text-text-muted'
                }`}
              >
                <span className="text-xl">🏠</span>
                <span className="text-[10px] font-heading font-semibold flex items-center gap-1">
                  Dashboard
                  {currentPage === 'dashboard' && <span className="w-1 h-1 bg-accent rounded-full active-accent-glow"></span>}
                </span>
              </button>
              <button
                onClick={() => handleNavigate('report')}
                className={`flex flex-col items-center gap-1 transition-all duration-200 active-scale-down ${
                  currentPage === 'report' ? 'text-accent scale-105' : 'text-text-muted'
                }`}
              >
                <span className="text-xl">📋</span>
                <span className="text-[10px] font-heading font-semibold flex items-center gap-1">
                  Reports
                  {currentPage === 'report' && <span className="w-1 h-1 bg-accent rounded-full active-accent-glow"></span>}
                </span>
              </button>
              <button
                onClick={() => handleNavigate('prescription')}
                className={`flex flex-col items-center gap-1 transition-all duration-200 active-scale-down ${
                  currentPage === 'prescription' ? 'text-accent scale-105' : 'text-text-muted'
                }`}
              >
                <span className="text-xl">💊</span>
                <span className="text-[10px] font-heading font-semibold flex items-center gap-1">
                  Rx
                  {currentPage === 'prescription' && <span className="w-1 h-1 bg-accent rounded-full active-accent-glow"></span>}
                </span>
              </button>
              <button
                onClick={() => handleNavigate('skin')}
                className={`flex flex-col items-center gap-1 transition-all duration-200 active-scale-down ${
                  currentPage === 'skin' ? 'text-accent scale-105' : 'text-text-muted'
                }`}
              >
                <span className="text-xl">🧴</span>
                <span className="text-[10px] font-heading font-semibold flex items-center gap-1">
                  Skin
                  {currentPage === 'skin' && <span className="w-1 h-1 bg-accent rounded-full active-accent-glow"></span>}
                </span>
              </button>
              <button
                onClick={() => handleNavigate('summary')}
                className={`flex flex-col items-center gap-1 transition-all duration-200 active-scale-down ${
                  currentPage === 'summary' ? 'text-accent scale-105' : 'text-text-muted'
                }`}
              >
                <span className="text-xl">📊</span>
                <span className="text-[10px] font-heading font-semibold flex items-center gap-1">
                  Summary
                  {currentPage === 'summary' && <span className="w-1 h-1 bg-accent rounded-full active-accent-glow"></span>}
                </span>
              </button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 pb-24 md:pb-0">
            {renderPage()}
          </main>

          {/* Footer */}
          <footer className="bg-white text-text-muted mt-16 py-12 border-t border-border-warm font-body">
            <div className="max-w-6xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h4 className="text-text-primary font-heading font-bold mb-4">MediScan AI</h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Understand your health instantly with AI-powered analysis.
                  </p>
                </div>
                <div>
                  <h4 className="text-text-primary font-heading font-bold mb-4">Features</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-accent transition-all duration-200">Lab Reports</a></li>
                    <li><a href="#" className="hover:text-accent transition-all duration-200">Prescriptions</a></li>
                    <li><a href="#" className="hover:text-accent transition-all duration-200">Skin Analysis</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-text-primary font-heading font-bold mb-4">Company</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-accent transition-all duration-200">About</a></li>
                    <li><a href="#" className="hover:text-accent transition-all duration-200">Contact</a></li>
                    <li><a href="#" className="hover:text-accent transition-all duration-200">Careers</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-text-primary font-heading font-bold mb-4">Legal</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-accent transition-all duration-200">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-accent transition-all duration-200">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-accent transition-all duration-200">Medical Disclaimer</a></li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-border-warm pt-8 text-center text-sm text-text-muted">
                <p>&copy; 2026 MediScan AI. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
