import { useState } from 'react';
import PrescriptionHistorySection from '../components/PrescriptionHistorySection';

export default function DashboardPage({ onNavigate, user, prescriptions }) {
  const [activeTab, setActiveTab] = useState('overview');
  
  const features = [
    {
      id: 'report',
      title: 'Analyze Report',
      description: 'Upload lab reports and get instant insights on your health metrics',
      icon: '📋',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'prescription',
      title: 'Decode Prescription',
      description: 'Upload your prescription to understand medicines and dosages',
      icon: '💊',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'skin',
      title: 'Skin Analysis',
      description: 'Get AI-powered skin health assessment with personalized care tips',
      icon: '🧴',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'summary',
      title: 'Health Summary',
      description: 'View your overall health score and key insights',
      icon: '📊',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const recentAnalysis = [
    { date: 'Today', type: 'Lab Report', status: 'High urgency' },
    { date: 'Yesterday', type: 'Skin Analysis', status: 'Moderate' },
    { date: '2 days ago', type: 'Prescription Decode', status: 'Complete' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome, {user?.name || 'User'}! 👋
          </h1>
          <p className="text-blue-100">
            Manage your health insights, prescriptions, and medical records all in one place.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-8 border-b border-gray-300">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 font-semibold transition-all border-b-2 ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            🏠 Overview
          </button>
          <button
            onClick={() => setActiveTab('prescriptions')}
            className={`px-6 py-3 font-semibold transition-all border-b-2 relative ${
              activeTab === 'prescriptions'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            💊 Prescriptions
            {prescriptions.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                {prescriptions.length}
              </span>
            )}
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-12">
            {/* Feature Cards */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Access</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                  <button
                    key={feature.id}
                    onClick={() => onNavigate(feature.id)}
                    className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color}`}></div>
                    
                    {/* Content */}
                    <div className="relative z-10 p-8 text-white h-full flex flex-col justify-between">
                      <div className="text-5xl mb-4">{feature.icon}</div>
                      <div className="text-left">
                        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                        <p className="text-blue-50 text-sm">{feature.description}</p>
                      </div>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Analysis Section */}
            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Analysis</h2>
              
              <div className="space-y-4">
                {recentAnalysis.length > 0 ? (
                  recentAnalysis.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                          📅
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{item.type}</p>
                          <p className="text-sm text-gray-600">{item.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-3 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-full">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-8">No analysis history yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Prescriptions Tab */}
        {activeTab === 'prescriptions' && (
          <PrescriptionHistorySection prescriptions={prescriptions} />
        )}
      </div>
    </div>
  );
}
