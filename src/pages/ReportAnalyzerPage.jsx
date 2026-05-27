import { useState } from 'react';
import UploadSection from '../components/UploadSection';
import ResultCard from '../components/ResultCard';
import { fetchReportAnalysis } from '../services/apiClient';

export default function ReportAnalyzerPage({ onNavigate }) {
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileSelected = async (selectedFile) => {
    setFile(selectedFile);
    setIsLoading(true);
    
    // Simulate file upload and analysis
    const analysisResult = await fetchReportAnalysis();
    setResult(analysisResult);
    setIsLoading(false);
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
  };

  const getUrgencyColor = (level) => {
    switch (level) {
      case 'High':
        return 'bg-danger-red/10 text-danger-red border border-danger-red/20';
      case 'Medium':
        return 'bg-warning-amber/10 text-warning-amber border border-warning-amber/20';
      case 'Low':
        return 'bg-accent/10 text-accent border border-accent/20';
      default:
        return 'bg-black/[0.03] text-text-primary border border-border-warm';
    }
  };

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
          <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-text-primary mb-2">Lab Report Analyzer</h1>
          <p className="text-text-muted font-body">Upload your lab report (PDF or image) to get instant health insights</p>
        </div>

        {!result ? (
          // Upload Section
          <div className="glass-card p-8 border border-border-warm shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
            <UploadSection onFileSelected={handleFileSelected} acceptedTypes=".pdf,image/*" />
            
            {file && !isLoading && (
              <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-xl">
                <p className="text-accent font-medium font-body flex items-center gap-2">
                  <span>✓</span> File selected: <span className="font-mono text-xs">{file.name}</span>
                </p>
              </div>
            )}

            {isLoading && (
              <div className="mt-8 text-center space-y-4">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-accent/10 border-t-accent"></div>
                </div>
                <div className="max-w-xs mx-auto">
                  <div className="w-full h-1.5 bg-black/5 rounded-full overflow-hidden">
                    <div className="shimmer-progress-bar h-full rounded-full w-full"></div>
                  </div>
                </div>
                <p className="text-text-primary font-heading font-medium">Analyzing your report...</p>
                <p className="text-text-muted text-sm font-body">This may take a moment</p>
              </div>
            )}
          </div>
        ) : (
          // Results Section
          <div>
            {/* File Info Card */}
            <div className="bg-black/[0.02] border border-border-warm rounded-2xl p-6 mb-8">
              <div className="flex justify-between items-start sm:items-center flex-col sm:flex-row gap-4">
                <div>
                  <h2 className="text-lg font-bold font-heading text-text-primary mb-1">Report Analyzed</h2>
                  <p className="text-text-muted text-sm font-mono break-all">File: {file?.name}</p>
                </div>
                <div className={`border px-4 py-2 rounded-full font-heading font-semibold text-xs uppercase tracking-wider ${getUrgencyColor(result.urgency)}`}>
                  🚨 {result.urgency} Urgency
                </div>
              </div>
            </div>

            {/* Results Grid */}
            <div className="space-y-4">
              <ResultCard
                title="Abnormal Values"
                icon="🔴"
                items={result.abnormal}
                color="red"
                type="list"
              />

              <ResultCard
                title="Borderline Values"
                icon="🟡"
                items={result.borderline}
                color="yellow"
                type="list"
              />

              <ResultCard
                title="Normal Values"
                icon="🟢"
                items={result.normal}
                color="green"
                type="list"
              />

              <ResultCard
                title="Explanation"
                icon="📌"
                items={result.explanation}
                color="blue"
                type="text"
              />

              <ResultCard
                title="Health Suggestions"
                icon="✅"
                items={result.suggestions}
                color="green"
                type="list"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={handleReset}
                className="flex-1 bg-gradient-to-r from-accent to-accent-dark text-white font-bold h-[52px] rounded-full transition-all duration-200 active-scale-down font-heading tracking-wide flex items-center justify-center gap-2 shadow-[0_0_12px_rgba(201,169,110,0.2)] hover:shadow-[0_0_20px_rgba(201,169,110,0.35)]"
              >
                Analyze Another Report
              </button>
              <button
                onClick={() => onNavigate('dashboard')}
                className="flex-1 bg-black/[0.03] border border-border-warm hover:bg-black/[0.06] text-text-primary font-bold h-[52px] rounded-full transition-all duration-200 active-scale-down font-heading tracking-wide flex items-center justify-center"
              >
                Back to Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
