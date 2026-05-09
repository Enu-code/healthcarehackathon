import { useState } from 'react';
import UploadSection from '../components/UploadSection';
import MedicineCard from '../components/MedicineCard';
import { fetchPrescriptionAnalysis } from '../services/apiClient';

export default function PrescriptionDecoderPage({ onNavigate }) {
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileSelected = async (selectedFile) => {
    setFile(selectedFile);
    setIsLoading(true);
    
    // Simulate file upload and analysis
    const analysisResult = await fetchPrescriptionAnalysis();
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Prescription Decoder</h1>
          <p className="text-gray-600">Upload your prescription image to understand your medicines, dosages, and warnings</p>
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

            {isLoading && (
              <div className="mt-8 text-center">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-200 border-t-green-600"></div>
                </div>
                <p className="text-gray-600 font-medium mt-4">Decoding prescription...</p>
                <p className="text-gray-500 text-sm">Extracting medicine information</p>
              </div>
            )}
          </div>
        ) : (
          // Results Section
          <div>
            {/* File Info Card */}
            <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6 mb-8">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-bold text-green-900 mb-2">Prescription Decoded</h2>
                  <p className="text-green-700 text-sm">File: {file?.name}</p>
                </div>
                <div className={`border px-4 py-2 rounded-full font-semibold text-sm ${getUrgencyColor(result.urgency)}`}>
                  {result.urgency} Priority
                </div>
              </div>
            </div>

            {/* Medicines List */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Medicines</h3>
              <div className="space-y-4">
                {result.medicines && result.medicines.length > 0 ? (
                  result.medicines.map((medicine, idx) => (
                    <MedicineCard
                      key={idx}
                      name={medicine.name}
                      purpose={medicine.purpose}
                      dosage={medicine.dosage}
                      warning={medicine.warning}
                    />
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-8">No medicines found</p>
                )}
              </div>
            </div>

            {/* Important Notes */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <h4 className="font-bold text-red-900 mb-3 flex items-center">
                <span className="mr-2 text-xl">⚠️</span> Important Notes
              </h4>
              <ul className="space-y-2 text-red-900 text-sm">
                <li>• Always follow the prescribed dosage as indicated</li>
                <li>• Do not skip doses unless advised by your doctor</li>
                <li>• Store medicines in cool, dry places away from moisture</li>
                <li>• Inform your doctor of any allergies or side effects</li>
                <li>• Complete the full course of antibiotics if prescribed</li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleReset}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Decode Another Prescription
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
