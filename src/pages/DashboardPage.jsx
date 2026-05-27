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
    <div className="min-h-screen bg-warm-white text-text-primary">
      {/* Welcome Section */}
      <div className="relative py-12 px-4 bg-gradient-to-br from-accent/5 via-accent-secondary/5 to-transparent border-b border-border-warm overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-text-primary mb-3 tracking-tight">
              Welcome, {user?.name || 'User'}! 👋
            </h1>
            <p className="text-text-muted font-body text-base max-w-xl">
              Manage your health insights, prescriptions, and medical records all in one place.
            </p>
          </div>
          
          {/* Health Score circular ring */}
          <div className="glass-card flex items-center gap-5 p-5 pr-8 border border-border-warm select-none shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  className="stroke-black/5 fill-none"
                  strokeWidth="6"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  className="stroke-accent fill-none transition-all duration-1000 ease-out"
                  strokeWidth="6"
                  strokeDasharray={2 * Math.PI * 34}
                  strokeDashoffset={2 * Math.PI * 34 - (62 / 100) * (2 * Math.PI * 34)}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-xl font-bold font-mono text-accent">
                62
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider font-heading mb-0.5">Health Score</p>
              <p className="text-lg font-bold font-heading text-text-primary">Moderate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-border-warm pb-0.5">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 font-heading font-semibold transition-all duration-200 active-scale-down flex items-center gap-1.5 border-b-2 ${
              activeTab === 'overview'
                ? 'border-accent text-accent'
                : 'border-transparent text-text-muted hover:text-text-primary'
            }`}
          >
            🏠 Overview
          </button>
          <button
            onClick={() => setActiveTab('prescriptions')}
            className={`px-6 py-3 font-heading font-semibold transition-all duration-200 active-scale-down flex items-center gap-1.5 border-b-2 relative ${
              activeTab === 'prescriptions'
                ? 'border-accent text-accent'
                : 'border-transparent text-text-muted hover:text-text-primary'
            }`}
          >
            💊 Prescriptions
            {prescriptions.length > 0 && (
              <span className="bg-danger-red text-white text-[10px] font-extrabold rounded-full h-5 w-5 flex items-center justify-center font-mono">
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
              <h2 className="text-xl font-bold font-heading text-text-primary mb-6 flex items-center gap-2">
                <span>⚡</span> Quick Access
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                  <button
                    key={feature.id}
                    onClick={() => onNavigate(feature.id)}
                    className="group text-left glass-card glass-card-hover overflow-hidden transition-all-custom flex flex-col justify-between active-scale-down border border-border-warm relative h-64 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
                  >
                    {/* Top soft gradient edge bar */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${feature.color}`} />
                    
                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div className="text-4xl group-hover:scale-110 transition-transform duration-200 select-none">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold font-heading text-text-primary mb-2 group-hover:text-accent transition-colors duration-200">
                          {feature.title}
                        </h3>
                        <p className="text-text-muted text-xs font-body leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Analysis Section */}
            <div className="glass-card p-8 border border-border-warm shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <h2 className="text-xl font-bold font-heading text-text-primary mb-6 flex items-center gap-2">
                <span>📅</span> Recent Analysis
              </h2>
              
              <div className="space-y-4">
                {recentAnalysis.length > 0 ? (
                  recentAnalysis.map((item, idx) => {
                    const isHighUrgency = item.status.toLowerCase().includes('high');
                    const isModerate = item.status.toLowerCase().includes('moderate');
                    const statusBadgeColor = isHighUrgency
                      ? 'bg-danger-red/10 text-danger-red border border-danger-red/20'
                      : isModerate
                      ? 'bg-warning-amber/10 text-warning-amber border border-warning-amber/20'
                      : 'bg-accent/10 text-accent border border-accent/20';

                    return (
                      <div key={idx} className="flex items-center justify-between p-4 bg-black/[0.02] rounded-xl border border-border-warm hover:border-accent/30 hover:bg-black/[0.04] transition-all duration-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-lg select-none">
                            📊
                          </div>
                          <div>
                            <p className="font-semibold font-heading text-text-primary text-sm sm:text-base">{item.type}</p>
                            <p className="text-xs text-text-muted font-mono">{item.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${statusBadgeColor}`}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center text-text-muted py-8 font-body">No analysis history yet</p>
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
