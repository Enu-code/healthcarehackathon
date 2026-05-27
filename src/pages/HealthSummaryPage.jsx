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
      <div className="min-h-screen bg-warm-white py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-accent/20 border-t-accent"></div>
          </div>
          <p className="text-text-muted font-medium mt-4">Loading your health summary...</p>
        </div>
      </div>
    );
  }

  const getHealthScoreColor = (score) => {
    if (score >= 80) return { bg: 'bg-green-600/10 border-green-600/20 text-green-600', text: 'Excellent' };
    if (score >= 60) return { bg: 'bg-warning-amber/10 border-warning-amber/20 text-warning-amber', text: 'Good' };
    if (score >= 40) return { bg: 'bg-orange-500/10 border-orange-500/20 text-orange-500', text: 'Fair' };
    return { bg: 'bg-danger-red/10 border-danger-red/20 text-danger-red', text: 'Needs Attention' };
  };

  const scoreInfo = getHealthScoreColor(summary.overallHealthScore);

  return (
    <div className="min-h-screen bg-warm-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-accent hover:text-accent-dark flex items-center mb-4 font-semibold font-heading transition-colors active-scale-down text-sm"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-text-primary mb-2">Your Health Summary</h1>
          <p className="text-text-muted font-body">Overview of your health status and recommendations</p>
        </div>

        {/* Overall Health Score Card */}
        <div className="glass-card p-8 border border-border-warm shadow-xl text-center mb-8">
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider font-heading mb-6">Overall Health Status</p>
          <div className="flex flex-col items-center justify-center">
            {/* score ring */}
            <div className="relative w-40 h-40 flex items-center justify-center mb-4 select-none">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="68"
                  className="stroke-black/5 fill-none"
                  strokeWidth="8"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="68"
                  className="stroke-accent fill-none"
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 68}
                  strokeDashoffset={2 * Math.PI * 68 - (summary.overallHealthScore / 100) * (2 * Math.PI * 68)}
                  strokeLinecap="round"
                  style={{ stroke: 'url(#scoreGradient)' }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C9A96E" />
                    <stop offset="100%" stopColor="#B8955A" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-5xl font-extrabold font-mono text-text-primary">
                  {summary.overallHealthScore}
                </span>
                <span className="text-[10px] text-text-muted font-heading font-medium tracking-wide mt-1 uppercase">
                  Score
                </span>
              </div>
            </div>
            <h3 className="text-2xl font-bold font-heading text-text-primary">{scoreInfo.text}</h3>
            <p className="text-text-muted text-sm font-body mt-1">Based on report analytics, skin photos and records</p>
          </div>

          {/* Category bars */}
          <div className="mt-8 pt-8 border-t border-border-warm max-w-lg mx-auto text-left space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold font-heading mb-1.5">
                <span className="text-text-primary">Cardiovascular Health</span>
                <span className="text-accent">75%</span>
              </div>
              <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                <div className="h-full bg-accent rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold font-heading mb-1.5">
                <span className="text-text-primary">Metabolic Glucose</span>
                <span className="text-danger-red">45%</span>
              </div>
              <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                <div className="h-full bg-danger-red rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold font-heading mb-1.5">
                <span className="text-text-primary">Vitamin & Immunity</span>
                <span className="text-warning-amber">55%</span>
              </div>
              <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                <div className="h-full bg-warning-amber rounded-full" style={{ width: '55%' }}></div>
              </div>
            </div>
          </div>

          {/* Sparkline chart */}
          <div className="mt-8 pt-8 border-t border-border-warm max-w-lg mx-auto text-left">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider font-heading mb-4">Health Score History</p>
            <div className="relative w-full h-24 bg-black/[0.02] rounded-xl border border-border-warm overflow-hidden p-2">
              <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="sparklineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#C9A96E" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Fill path */}
                <path
                  d="M 0 30 L 0 25 L 20 20 L 40 28 L 60 15 L 80 18 L 100 8 L 100 30 Z"
                  fill="url(#sparklineGrad)"
                />
                {/* Stroke path */}
                <path
                  d="M 0 25 L 20 20 L 40 28 L 60 15 L 80 18 L 100 8"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="absolute bottom-2 left-3 right-3 flex justify-between text-[8px] font-mono text-text-muted select-none">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Today</span>
              </div>
            </div>
          </div>
        </div>

        {/* Urgency Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 font-body">
          <div className="bg-danger-red/5 border-l-4 border-danger-red rounded-xl p-6 shadow-sm border-y border-r border-border-warm">
            <p className="text-xs font-semibold text-danger-red uppercase tracking-wide font-heading mb-2">High Urgency</p>
            <p className="text-3xl font-bold font-mono text-danger-red">{summary.urgencyOverview.high}</p>
            <p className="text-sm text-text-muted mt-2">Needs immediate attention</p>
          </div>

          <div className="bg-warning-amber/5 border-l-4 border-warning-amber rounded-xl p-6 shadow-sm border-y border-r border-border-warm">
            <p className="text-xs font-semibold text-warning-amber uppercase tracking-wide font-heading mb-2">Medium Priority</p>
            <p className="text-3xl font-bold font-mono text-warning-amber">{summary.urgencyOverview.medium}</p>
            <p className="text-sm text-text-muted mt-2">Monitor closely</p>
          </div>

          <div className="bg-accent/5 border-l-4 border-accent rounded-xl p-6 shadow-sm border-y border-r border-border-warm">
            <p className="text-xs font-semibold text-accent uppercase tracking-wide font-heading mb-2">Low Risk</p>
            <p className="text-3xl font-bold font-mono text-accent">{summary.urgencyOverview.low}</p>
            <p className="text-sm text-text-muted mt-2">Maintain current routine</p>
          </div>
        </div>

        {/* Key Issues */}
        <div className="glass-card p-8 border border-border-warm shadow-lg mb-8">
          <h2 className="text-xl font-bold font-heading text-text-primary mb-6 flex items-center gap-2">
            <span>⚠️</span> Key Health Issues
          </h2>

          <div className="space-y-3">
            {summary.keyIssues && summary.keyIssues.length > 0 ? (
              summary.keyIssues.map((issue, idx) => {
                const issueLower = issue.toLowerCase();
                const dotColor = issueLower.includes('glucose') || issueLower.includes('hemoglobin') || issueLower.includes('anemia')
                  ? 'bg-danger-red shadow-[0_0_8px_rgba(220,38,38,0.4)]'
                  : issueLower.includes('vitamin') || issueLower.includes('skin') || issueLower.includes('thyroid')
                  ? 'bg-warning-amber shadow-[0_0_8px_rgba(217,119,6,0.4)]'
                  : 'bg-accent shadow-[0_0_8px_rgba(201,169,110,0.4)]';

                return (
                  <div key={idx} className="flex items-center justify-between p-4 bg-black/[0.02] rounded-xl border border-border-warm hover:border-accent/30 hover:bg-black/[0.04] transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
                      <p className="text-text-primary font-body text-sm sm:text-base">{issue}</p>
                    </div>
                    <span className="text-text-muted font-mono text-xs">#{idx + 1}</span>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-text-muted py-8 font-body">No major issues detected</p>
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-accent/5 border-l-4 border-accent rounded-2xl p-8 mb-8 border-y border-r border-border-warm font-body">
          <h3 className="text-xl font-bold font-heading text-accent mb-4 flex items-center gap-2">
            <span>💡</span> Recommendations
          </h3>
          <ul className="space-y-3 text-text-primary text-sm font-body">
            <li className="flex items-start">
              <span className="mr-3 text-accent font-bold">✓</span>
              <span>Schedule regular health check-ups every 3-6 months</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-accent font-bold">✓</span>
              <span>Maintain a balanced diet rich in fruits, vegetables, and whole grains</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-accent font-bold">✓</span>
              <span>Exercise for at least 30 minutes daily (walking, cycling, yoga)</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-accent font-bold">✓</span>
              <span>Stay hydrated - drink at least 8 glasses of water per day</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-accent font-bold">✓</span>
              <span>Get 7-8 hours of quality sleep each night</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-accent font-bold">✓</span>
              <span>Manage stress through meditation, breathing exercises, or therapy</span>
            </li>
          </ul>
        </div>

        {/* Last Updated */}
        <div className="text-center text-text-muted text-xs font-mono mb-8 select-none">
          Last updated: {summary.lastUpdated}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <button
            onClick={() => onNavigate('report')}
            className="flex-1 bg-gradient-to-r from-accent to-accent-dark text-white font-bold h-[52px] rounded-full transition-all duration-200 active-scale-down font-heading tracking-wide flex items-center justify-center gap-2 shadow-[0_0_12px_rgba(201,169,110,0.2)] hover:shadow-[0_0_20px_rgba(201,169,110,0.35)]"
          >
            Analyze Lab Report
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex-1 bg-black/[0.03] border border-border-warm hover:bg-black/[0.06] text-text-primary font-bold h-[52px] rounded-full transition-all duration-200 active-scale-down font-heading tracking-wide flex items-center justify-center"
          >
            Back to Home
          </button>
        </div>

        {/* Premium Section */}
        <div className="mt-12 py-8 border-t border-border-warm font-body">
          <div className="glass-card p-8 border-2 border-accent/30 relative overflow-hidden shadow-[0_8px_32px_rgba(201,169,110,0.08)]">
            
            {/* Background blurred elements for premium feel */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 blur-3xl rounded-full"></div>
            
            {/* Header with "Pro" Badge */}
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-xl font-bold font-heading text-text-primary">Detailed Health Analytics</h3>
              <span className="relative overflow-hidden bg-gradient-to-r from-accent to-accent-dark text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider font-heading shadow-[0_0_8px_rgba(201,169,110,0.25)] select-none">
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer" />
                Pro
              </span>
            </div>

            {/* Content */}
            <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-6">
              Personalized wellness plans, trend analysis, and detailed medical explanations are available in the premium version.
            </p>

            {/* Locked Mock Items */}
            <div className="relative rounded-xl border border-border-warm bg-black/[0.02] p-4 mb-6 filter blur-[2px] opacity-40 select-none">
              <div className="flex justify-between items-center text-xs font-mono text-text-muted mb-2">
                <span>TREND ANALYSIS REPORT</span>
                <span>LOCKED</span>
              </div>
              <div className="h-4 bg-black/10 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-black/10 rounded w-1/2"></div>
            </div>
            
            {/* Lock overlay icon */}
            <div className="absolute inset-x-0 bottom-[124px] flex items-center justify-center pointer-events-none">
              <div className="bg-warm-white/90 border border-accent/40 text-accent rounded-full w-12 h-12 flex items-center justify-center text-xl shadow-[0_4px_16px_rgba(0,0,0,0.1)]">
                🔒
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full sm:w-auto bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent text-white font-bold h-[52px] px-8 rounded-full transition-all duration-200 active-scale-down font-heading tracking-wide shadow-[0_0_15px_rgba(201,169,110,0.2)] flex items-center justify-center gap-2">
              Upgrade to Pro Now
            </button>
            <p className="text-[10px] text-accent/70 mt-3 italic font-heading">Coming soon — standard health services remain free</p>
          </div>
        </div>
      </div>
    </div>
  );
}
