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
    <div className="min-h-screen flex flex-col">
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
          <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
              <button
                onClick={() => handleNavigate('dashboard')}
                className="flex items-center space-x-2 text-xl font-bold text-blue-600 hover:text-blue-800 transition-colors"
              >
                <span className="text-3xl">🏥</span>
                <span>Health Insights</span>
              </button>

              <nav className="hidden md:flex items-center space-x-6">
                <button
                  onClick={() => handleNavigate('dashboard')}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    currentPage === 'dashboard'
                      ? 'bg-blue-100 text-blue-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  🏠 Dashboard
                </button>
                <button
                  onClick={() => handleNavigate('report')}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    currentPage === 'report'
                      ? 'bg-blue-100 text-blue-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  📋 Reports
                </button>
                <button
                  onClick={() => handleNavigate('prescription')}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    currentPage === 'prescription'
                      ? 'bg-blue-100 text-blue-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  💊 Prescriptions
                </button>
                <button
                  onClick={() => handleNavigate('skin')}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    currentPage === 'skin'
                      ? 'bg-blue-100 text-blue-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  🧴 Skin
                </button>
                <button
                  onClick={() => handleNavigate('summary')}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    currentPage === 'summary'
                      ? 'bg-blue-100 text-blue-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  📊 Summary
                </button>
              </nav>

              {/* User Info and Logout */}
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-gray-900">Welcome, {user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden border-t border-gray-200 bg-gray-50 px-4 py-3 flex gap-2 overflow-x-auto">
              <button
                onClick={() => handleNavigate('dashboard')}
                className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${
                  currentPage === 'dashboard'
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'bg-white text-gray-700 border border-gray-200'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => handleNavigate('report')}
                className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${
                  currentPage === 'report'
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'bg-white text-gray-700 border border-gray-200'
                }`}
              >
                Reports
              </button>
              <button
                onClick={() => handleNavigate('prescription')}
                className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${
                  currentPage === 'prescription'
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'bg-white text-gray-700 border border-gray-200'
                }`}
              >
                Prescriptions
              </button>
              <button
                onClick={() => handleNavigate('skin')}
                className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${
                  currentPage === 'skin'
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'bg-white text-gray-700 border border-gray-200'
                }`}
              >
                Skin
              </button>
              <button
                onClick={() => handleNavigate('summary')}
                className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${
                  currentPage === 'summary'
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'bg-white text-gray-700 border border-gray-200'
                }`}
              >
                Summary
              </button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1">
            {renderPage()}
          </main>

          {/* Footer */}
          <footer className="bg-gray-900 text-gray-300 mt-16 py-12 border-t border-gray-800">
            <div className="max-w-6xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h4 className="text-white font-bold mb-4">Health Insights</h4>
                  <p className="text-sm text-gray-400">
                    Understand your health instantly with AI-powered analysis.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">Features</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">Lab Reports</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Prescriptions</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Skin Analysis</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">Company</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">Legal</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                <p>&copy; 2025 Health Insights. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
