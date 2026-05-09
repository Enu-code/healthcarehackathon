export default function SkinResultCard({ condition, severity, attention, suggestions, urgency }) {
  const getUrgencyColor = (level) => {
    switch (level.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  const getSeverityColor = (level) => {
    switch (level.toLowerCase()) {
      case 'high':
      case 'severe':
        return 'text-red-600';
      case 'moderate':
        return 'text-yellow-600';
      case 'mild':
      case 'low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{condition}</h2>
            <p className="text-gray-600 mt-2">Skin analysis result based on your uploaded image</p>
          </div>
          <div className={`border-2 px-4 py-2 rounded-full font-semibold text-sm ${getUrgencyColor(urgency)}`}>
            {urgency}
          </div>
        </div>
      </div>

      {/* Main Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            📊 Severity Level
          </p>
          <p className={`text-2xl font-bold ${getSeverityColor(severity)}`}>
            {severity}
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            🚨 Attention
          </p>
          <p className="text-lg font-semibold text-gray-900">
            {attention}
          </p>
        </div>
      </div>

      {/* Suggestions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
          <span className="mr-2">🧴</span> Care Suggestions
        </h3>
        <ul className="space-y-3">
          {suggestions && suggestions.length > 0 ? (
            suggestions.map((suggestion, idx) => (
              <li key={idx} className="flex items-start text-blue-900">
                <span className="mr-3 text-blue-600 font-bold">✓</span>
                <span>{suggestion}</span>
              </li>
            ))
          ) : (
            <li className="text-blue-700 italic">No suggestions available</li>
          )}
        </ul>
      </div>
    </div>
  );
}
