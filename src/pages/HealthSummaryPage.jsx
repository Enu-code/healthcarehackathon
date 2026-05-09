import { useState, useEffect } from 'react';
import { getHealthSummary } from '../services/apiClient';

export default function HealthSummaryPage({ onNavigate }) {
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      const data = await getHealthSummary();
      setSummary(data);
      setIsLoading(false);
    };
    
    fetchSummary();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
          </div>
          <p className="text-gray-600 font-medium mt-4">Loading your health summary...</p>
        </div>
      </div>
    );
  }

  const getHealthScoreColor = (score) => {
    if (score >= 80) return { bg: 'from-green-500 to-green-600', text: 'Excellent' };
    if (score >= 60) return { bg: 'from-yellow-500 to-yellow-600', text: 'Good' };
    if (score >= 40) return { bg: 'from-orange-500 to-orange-600', text: 'Fair' };
    return { bg: 'from-red-500 to-red-600', text: 'Needs Attention' };
  };

  const scoreInfo = getHealthScoreColor(summary.overallHealthScore);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-blue-600 hover:text-blue-800 flex items-center mb-4 font-medium"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Health Summary</h1>
          <p className="text-gray-600">Overview of your health status and recommendations</p>
        </div>

        {/* Overall Health Score */}
        <div className={`bg-gradient-to-br ${scoreInfo.bg} text-white rounded-xl shadow-lg p-10 mb-8`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold opacity-90 mb-2">OVERALL HEALTH SCORE</p>
              <p className="text-6xl font-bold">{summary.overallHealthScore}</p>
              <p className="text-xl mt-3 font-semibold">{scoreInfo.text}</p>
            </div>
            <div className="text-8xl opacity-20">📊</div>
          </div>
        </div>

        {/* Urgency Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 shadow-sm">
            <p className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-2">High Urgency</p>
            <p className="text-3xl font-bold text-red-700">{summary.urgencyOverview.high}</p>
            <p className="text-sm text-red-600 mt-2">Needs immediate attention</p>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-6 shadow-sm">
            <p className="text-xs font-semibold text-yellow-600 uppercase tracking-wide mb-2">Medium Priority</p>
            <p className="text-3xl font-bold text-yellow-700">{summary.urgencyOverview.medium}</p>
            <p className="text-sm text-yellow-600 mt-2">Monitor closely</p>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6 shadow-sm">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-2">Low Risk</p>
            <p className="text-3xl font-bold text-green-700">{summary.urgencyOverview.low}</p>
            <p className="text-sm text-green-600 mt-2">Maintain current routine</p>
          </div>
        </div>

        {/* Key Issues */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="text-3xl mr-3">⚠️</span> Key Health Issues
          </h2>

          <div className="space-y-4">
            {summary.keyIssues && summary.keyIssues.length > 0 ? (
              summary.keyIssues.map((issue, idx) => (
                <div key={idx} className="flex items-start p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-red-200 text-red-700 font-bold text-sm">
                      {idx + 1}
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-gray-900 font-medium">{issue}</p>
                  </div>
                  <div className="text-red-500 text-xl">•</div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No major issues detected</p>
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
            <span className="text-2xl mr-3">💡</span> Recommendations
          </h3>
          <ul className="space-y-3 text-blue-900">
            <li className="flex items-start">
              <span className="mr-3 text-blue-600 font-bold">✓</span>
              <span>Schedule regular health check-ups every 3-6 months</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600 font-bold">✓</span>
              <span>Maintain a balanced diet rich in fruits, vegetables, and whole grains</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600 font-bold">✓</span>
              <span>Exercise for at least 30 minutes daily (walking, cycling, yoga)</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600 font-bold">✓</span>
              <span>Stay hydrated - drink at least 8 glasses of water per day</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600 font-bold">✓</span>
              <span>Get 7-8 hours of quality sleep each night</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600 font-bold">✓</span>
              <span>Manage stress through meditation, breathing exercises, or therapy</span>
            </li>
          </ul>
        </div>

        {/* Last Updated */}
        <div className="text-center text-gray-500 text-sm mb-8">
          Last updated: {summary.lastUpdated}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 flex-col sm:flex-row">
          <button
            onClick={() => onNavigate('report')}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Analyze Lab Report
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Back to Home
          </button>
        </div>

        {/* Premium Section */}
        <div className="mt-12 py-8 bg-gradient-to-r from-gray-100 to-gray-50 border-t border-gray-200">
          <div className="bg-white rounded-xl p-8 border-2 border-purple-200 relative opacity-75">
            <div className="absolute top-3 right-4 text-3xl">🔒</div>
            <h3 className="text-xl font-bold text-gray-400 mb-2">Detailed Health Analytics</h3>
            <p className="text-gray-400">
              Personalized wellness plans, trend analysis, and detailed medical explanations are available in the premium version.
            </p>
            <p className="text-sm text-gray-400 mt-3 italic">Coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
