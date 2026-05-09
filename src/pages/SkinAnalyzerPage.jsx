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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Skin Analyzer</h1>
          <p className="text-gray-600">Upload a clear photo of your skin to get AI-powered analysis and care recommendations</p>
        </div>

        {!result ? (
          // Upload Section
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <UploadSection onFileSelected={handleFileSelected} acceptedTypes="image/*" />
            
            {file && !isLoading && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-medium">
                  ✓ File selected: {file.name}
                </p>
              </div>
            )}

            {preview && !isLoading && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-600 mb-3">Preview:</p>
                <img 
                  src={preview} 
                  alt="Skin preview" 
                  className="max-h-64 mx-auto rounded-lg border border-gray-300"
                />
              </div>
            )}

            {isLoading && (
              <div className="mt-8 text-center">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-600"></div>
                </div>
                <p className="text-gray-600 font-medium mt-4">Analyzing skin condition...</p>
                <p className="text-gray-500 text-sm">Using AI to evaluate your skin</p>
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
                <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
                  <p className="text-sm font-semibold text-gray-600 mb-3">Analyzed Image</p>
                  <img 
                    src={preview} 
                    alt="Skin preview" 
                    className="w-full h-auto rounded-lg border border-gray-200"
                  />
                </div>
              </div>

              {/* Quick Info Cards */}
              <div className="md:col-span-2 space-y-4">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow p-6">
                  <p className="text-sm font-semibold opacity-90 mb-2">CONDITION</p>
                  <h3 className="text-2xl font-bold">{result.condition}</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">📊 Severity</p>
                    <p className="text-xl font-bold text-gray-900">{result.severity}</p>
                  </div>

                  <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">🚨 Attention</p>
                    <p className="text-lg font-semibold text-gray-900">{result.attention}</p>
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
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <p className="text-sm text-blue-900">
                <strong>📋 Disclaimer:</strong> This analysis is for informational purposes only and should not replace professional medical advice. 
                Please consult a dermatologist for proper diagnosis and treatment.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={handleReset}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Analyze Another Photo
              </button>
              <button
                onClick={() => onNavigate('dashboard')}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-3 px-6 rounded-lg transition-colors"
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
