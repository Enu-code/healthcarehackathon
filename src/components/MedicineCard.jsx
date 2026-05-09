export default function MedicineCard({ name, purpose, dosage, warning }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow mb-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-600 mt-1">{purpose}</p>
        </div>
        <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
          Rx
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Dosage</p>
          <p className="text-sm text-gray-900 mt-1">{dosage}</p>
        </div>

        {warning && (
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
            <p className="flex items-start">
              <span className="text-yellow-600 font-bold mr-2">⚠️</span>
              <span className="text-sm text-yellow-800">{warning}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
