import { useState } from 'react';

export default function PrescriptionHistorySection({ prescriptions }) {
  const [selectedPrescription, setSelectedPrescription] = useState(null);

  if (prescriptions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <span className="text-3xl mr-3">💊</span> Prescription History
        </h2>
        <div className="text-center py-12">
          <div className="text-6xl mb-4 opacity-30">📝</div>
          <p className="text-gray-600 text-lg">No prescriptions uploaded yet</p>
          <p className="text-gray-500 text-sm mt-2">
            Use the Prescription Decoder to upload and track your prescriptions
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
        <span className="text-3xl mr-3">💊</span> Prescription History ({prescriptions.length})
      </h2>

      {/* Prescriptions List */}
      <div className="space-y-4 mb-6">
        {prescriptions.map((prescription, idx) => {
          const medicineNames = prescription.medicines
            .map(m => m.name)
            .join(', ');

          return (
            <div
              key={idx}
              onClick={() => setSelectedPrescription(prescription)}
              className="border border-gray-200 rounded-lg p-5 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer hover:bg-blue-50"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-2">📅 {prescription.date}</p>
                  <p className="font-semibold text-gray-900 mb-2">
                    {prescription.medicines.length} Medicine{prescription.medicines.length !== 1 ? 's' : ''}
                  </p>
                  <p className="text-sm text-gray-700">{medicineNames}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  prescription.urgency === 'High'
                    ? 'bg-red-100 text-red-800'
                    : prescription.urgency === 'Medium'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {prescription.urgency}
                </div>
              </div>
              <div className="mt-3 text-right">
                <span className="text-blue-600 text-sm font-semibold hover:text-blue-700">
                  View Details →
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Details Modal */}
      {selectedPrescription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between sticky top-0">
              <h3 className="text-2xl font-bold">Prescription Details</h3>
              <button
                onClick={() => setSelectedPrescription(null)}
                className="text-2xl hover:opacity-80 transition-opacity"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-8 space-y-6">
              {/* Date and Urgency */}
              <div className="flex items-center justify-between pb-6 border-b border-gray-200">
                <div>
                  <p className="text-gray-600 text-sm">Upload Date</p>
                  <p className="text-lg font-semibold text-gray-900">
                    📅 {selectedPrescription.date}
                  </p>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  selectedPrescription.urgency === 'High'
                    ? 'bg-red-100 text-red-800'
                    : selectedPrescription.urgency === 'Medium'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  🚨 {selectedPrescription.urgency} Priority
                </div>
              </div>

              {/* Medicines List */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">💊</span> Medicines ({selectedPrescription.medicines.length})
                </h4>
                <div className="space-y-4">
                  {selectedPrescription.medicines.map((medicine, idx) => (
                    <div key={idx} className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                      <div className="flex items-start justify-between mb-3">
                        <h5 className="text-lg font-bold text-gray-900">{medicine.name}</h5>
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-xs font-semibold">
                          Rx
                        </span>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
                            Purpose
                          </p>
                          <p className="text-gray-900">{medicine.purpose}</p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
                            Dosage
                          </p>
                          <p className="text-gray-900">{medicine.dosage}</p>
                        </div>

                        {medicine.warning && (
                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                            <p className="flex items-start text-sm text-yellow-900">
                              <span className="mr-2">⚠️</span>
                              <span>{medicine.warning}</span>
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Notes */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
                <h4 className="font-bold text-blue-900 mb-3 flex items-center">
                  <span className="text-xl mr-2">ℹ️</span> Important Notes
                </h4>
                <ul className="text-sm text-blue-900 space-y-2">
                  <li>• Always follow the prescribed dosage as indicated</li>
                  <li>• Do not skip doses unless advised by your doctor</li>
                  <li>• Store medicines in cool, dry places away from moisture</li>
                  <li>• Inform your doctor of any allergies or side effects</li>
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-8 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setSelectedPrescription(null)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors"
              >
                Close
              </button>
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
