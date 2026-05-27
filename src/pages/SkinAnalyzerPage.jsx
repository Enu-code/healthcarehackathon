import { useState } from 'react';
import UploadSection from '../components/UploadSection';
import SkinResultCard from '../components/SkinResultCard';
import { fetchSkinAnalysis } from '../services/apiClient';

export default function SkinAnalyzerPage({ onNavigate }) {
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileSelected = async (selectedFile) => {
    setFile(selectedFile);
    
    // Create preview for image
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(selectedFile);
    
    setIsLoading(true);
    
    // Simulate file upload and analysis
    const analysisResult = await fetchSkinAnalysis();
    setResult(analysisResult);
    setIsLoading(false);
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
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
          <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-text-primary mb-2">Skin Analyzer</h1>
          <p className="text-text-muted font-body">Upload a clear photo of your skin to get AI-powered analysis and care recommendations</p>
        </div>

        {!result ? (
          // Upload Section
          <div className="glass-card p-8 border border-border-warm shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
            <UploadSection onFileSelected={handleFileSelected} acceptedTypes="image/*" />
            
            {file && !isLoading && (
              <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-xl">
                <p className="text-accent font-medium font-body flex items-center gap-2">
                  <span>✓</span> File selected: <span className="font-mono text-xs">{file.name}</span>
                </p>
              </div>
            )}

            {preview && !isLoading && (
              <div className="mt-6 space-y-3">
                <p className="text-sm font-semibold font-heading text-text-muted uppercase tracking-wider text-center">Camera View Finder Preview</p>
                <div className="relative w-full max-w-xs mx-auto aspect-square rounded-full overflow-hidden border-2 border-accent shadow-[0_0_15px_rgba(201,169,110,0.25)] animate-pulse-glow flex items-center justify-center bg-warm-white">
                  <img 
                    src={preview} 
                    alt="Skin preview" 
                    className="w-full h-full object-cover"
                  />
                  {/* Camera overlay border mask */}
                  <div className="absolute inset-0 border-[28px] border-warm-white/75 rounded-full pointer-events-none"></div>
                </div>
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
                <p className="text-text-primary font-heading font-medium">Analyzing skin condition...</p>
                <p className="text-text-muted text-sm font-body">Using AI to evaluate your skin</p>
              </div>
            )}
          </div>
        ) : (
          // Results Section
          <div>
            {/* Image Preview and Result */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Preview */}
              <div className="md:col-span-1">
                <div className="glass-card p-4 border border-border-warm shadow-md">
                  <p className="text-xs font-semibold text-text-muted uppercase tracking-wider font-heading mb-3 text-center">Analyzed Image</p>
                  <div className="relative aspect-square rounded-full overflow-hidden border-2 border-accent/50 shadow-[0_0_8px_rgba(201,169,110,0.2)]">
                    <img 
                      src={preview} 
                      alt="Skin preview" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Quick Info Cards */}
              <div className="md:col-span-2 space-y-4">
                <div className="bg-gradient-to-r from-accent/10 to-accent-secondary/10 border border-accent/20 text-text-primary rounded-2xl p-6 flex justify-between items-center gap-4">
                  <div>
                    <p className="text-xs font-semibold font-heading text-accent uppercase tracking-wider mb-2">CONDITION</p>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-text-primary">{result.condition}</h3>
                  </div>
                  {/* Confidence Rating ring */}
                  <div className="flex items-center gap-3">
                    <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          className="stroke-black/5 fill-none"
                          strokeWidth="4"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          className="stroke-accent fill-none"
                          strokeWidth="4"
                          strokeDasharray={2 * Math.PI * 26}
                          strokeDashoffset={2 * Math.PI * 26 - (88 / 100) * (2 * Math.PI * 26)}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute text-xs font-bold font-mono text-accent">
                        88%
                      </span>
                    </div>
                    <div className="hidden sm:block text-right">
                      <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider font-heading mb-0.5">Confidence</p>
                      <p className="text-xs font-bold text-accent font-heading">High</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-5 border border-border-warm">
                    <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider font-heading mb-1.5">📊 Severity</p>
                    <p className={`text-xl font-bold font-heading ${
                      result.severity.toLowerCase().includes('high') || result.severity.toLowerCase().includes('severe')
                        ? 'text-danger-red'
                        : result.severity.toLowerCase().includes('moderate')
                        ? 'text-warning-amber'
                        : 'text-accent'
                    }`}>{result.severity}</p>
                  </div>

                  <div className="glass-card p-5 border border-border-warm">
                    <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider font-heading mb-1.5">🚨 Attention</p>
                    <p className="text-sm sm:text-base font-semibold text-text-primary font-body">{result.attention}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full Result Card */}
            <SkinResultCard
              condition={result.condition}
              severity={result.severity}
              attention={result.attention}
              suggestions={result.suggestions}
              urgency={result.urgency}
            />

            {/* Disclaimer */}
            <div className="mt-8 bg-accent/5 border border-accent/15 rounded-2xl p-6 font-body">
              <p className="text-sm text-text-muted leading-relaxed">
                <strong className="text-accent font-heading">📋 Disclaimer:</strong> This analysis is for informational purposes only and should not replace professional medical advice. 
                Please consult a dermatologist for proper diagnosis and treatment.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={handleReset}
                className="flex-1 bg-gradient-to-r from-accent to-accent-dark text-white font-bold h-[52px] rounded-full transition-all duration-200 active-scale-down font-heading tracking-wide flex items-center justify-center gap-2 shadow-[0_0_12px_rgba(201,169,110,0.2)] hover:shadow-[0_0_20px_rgba(201,169,110,0.35)]"
              >
                Analyze Another Photo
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
