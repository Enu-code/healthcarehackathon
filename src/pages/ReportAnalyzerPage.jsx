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
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Lab Report Analyzer</h1>
          <p className="text-gray-600">Upload your lab report (PDF or image) to get instant health insights</p>
        </div>

        {!result ? (
          // Upload Section
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <UploadSection onFileSelected={handleFileSelected} acceptedTypes=".pdf,image/*" />
            
            {file && !isLoading && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-medium">
                  ✓ File selected: {file.name}
                </p>
              </div>
            )}

            {isLoading && (
              <div className="mt-8 text-center">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
                </div>
                <p className="text-gray-600 font-medium mt-4">Analyzing your report...</p>
                <p className="text-gray-500 text-sm">This may take a moment</p>
              </div>
            )}
          </div>
        ) : (
          // Results Section
          <div>
            {/* File Info Card */}
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 mb-8">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-bold text-blue-900 mb-2">Report Analyzed</h2>
                  <p className="text-blue-700 text-sm">File: {file?.name}</p>
                </div>
                <div className={`border px-4 py-2 rounded-full font-semibold text-sm ${getUrgencyColor(result.urgency)}`}>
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
            <div className="flex gap-4 mt-8">
              <button
                onClick={handleReset}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Analyze Another Report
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
