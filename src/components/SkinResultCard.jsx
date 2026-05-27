export default function SkinResultCard({ condition, severity, attention, suggestions, urgency }) {
  const getUrgencyColor = (level) => {
    switch (level.toLowerCase()) {
      case 'high':
        return 'bg-danger-red/10 text-danger-red border border-danger-red/20';
      case 'medium':
        return 'bg-warning-amber/10 text-warning-amber border border-warning-amber/20';
      case 'low':
        return 'bg-teal-accent/10 text-teal-accent border border-teal-accent/20';
      default:
        return 'bg-white/5 text-text-primary border border-white/10';
    }
  };

  const getSeverityColor = (level) => {
    switch (level.toLowerCase()) {
      case 'high':
      case 'severe':
        return 'text-danger-red';
      case 'moderate':
        return 'text-warning-amber';
      case 'mild':
      case 'low':
        return 'text-teal-accent';
      default:
        return 'text-text-muted';
    }
  };

  return (
    <div className="glass-card p-8 border border-white/8 shadow-xl">
      {/* Header */}
      <div className="border-b border-white/10 pb-6 mb-6">
        <div className="flex items-center justify-between gap-4 flex-col sm:flex-row">
          <div>
            <h2 className="text-2xl font-bold font-heading text-text-primary">{condition}</h2>
            <p className="text-text-muted text-sm font-body mt-1">Skin analysis result based on your uploaded image</p>
          </div>
          <div className={`px-4 py-2 rounded-full font-heading font-semibold text-xs tracking-wider uppercase ${getUrgencyColor(urgency)}`}>
            {urgency} Priority
          </div>
        </div>
      </div>

      {/* Main Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 font-body">
        <div className="bg-white/3 rounded-xl p-5 border border-white/5">
          <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider font-heading mb-1.5">
            📊 Severity Level
          </p>
          <p className={`text-xl font-bold font-heading ${getSeverityColor(severity)}`}>
            {severity}
          </p>
        </div>

        <div className="bg-white/3 rounded-xl p-5 border border-white/5">
          <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider font-heading mb-1.5">
            🚨 Attention
          </p>
          <p className="text-sm sm:text-base font-semibold text-text-primary">
            {attention}
          </p>
        </div>
      </div>

      {/* Routine Cards: Morning = warm amber tint, Evening = cool violet tint */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 font-body">
        <div className="bg-warning-amber/5 border border-warning-amber/20 rounded-2xl p-5 shadow-sm">
          <h4 className="font-heading font-bold text-warning-amber mb-3 flex items-center gap-2 text-sm sm:text-base">
            <span>☀️</span> Morning Routine
          </h4>
          <ul className="space-y-2 text-text-muted text-xs sm:text-sm">
            <li className="flex items-start gap-2">
              <span className="text-warning-amber font-bold">✓</span>
              <span>Wash face with lukewarm water</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-warning-amber font-bold">✓</span>
              <span>Apply gentle, oil-free moisturizer</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-warning-amber font-bold">✓</span>
              <span>Apply non-comedogenic sunscreen (SPF 30+)</span>
            </li>
          </ul>
        </div>

        <div className="bg-violet-accent/5 border border-violet-accent/20 rounded-2xl p-5 shadow-sm">
          <h4 className="font-heading font-bold text-violet-accent mb-3 flex items-center gap-2 text-sm sm:text-base">
            <span>🌙</span> Evening Routine
          </h4>
          <ul className="space-y-2 text-text-muted text-xs sm:text-sm">
            <li className="flex items-start gap-2">
              <span className="text-violet-accent font-bold">✓</span>
              <span>Cleanse with gentle acne cleanser</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-accent font-bold">✓</span>
              <span>Apply targeted treatment on acne spots</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-accent font-bold">✓</span>
              <span>Apply light recovery cream</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Product Chips: pill-shaped, glass fill, soft border */}
      <div className="bg-white/3 border border-white/5 rounded-2xl p-6 mb-6">
        <h4 className="font-heading font-bold text-text-primary mb-4 flex items-center gap-2 text-sm sm:text-base">
          <span>🧴</span> Recommended Products
        </h4>
        <div className="flex flex-wrap gap-2">
          {['Gentle Cleanser', 'Salicylic Serum', 'Oil-Free SPF 30', 'Ceramide Moisturizer', 'Zinc Gel'].map((prod, idx) => (
            <span
              key={idx}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold font-body bg-white/5 text-teal-accent border border-white/10 hover:bg-white/10 transition-colors duration-200 cursor-default select-none shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
            >
              {prod}
            </span>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div className="mt-6 pt-6 border-t border-white/5 font-body">
        <h4 className="font-heading font-bold text-teal-accent mb-3 flex items-center gap-2 text-sm sm:text-base">
          <span>💡</span> Care Suggestions
        </h4>
        <ul className="space-y-2 text-text-muted text-xs sm:text-sm">
          {suggestions && suggestions.length > 0 ? (
            suggestions.map((suggestion, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-teal-accent font-bold">✓</span>
                <span>{suggestion}</span>
              </li>
            ))
          ) : (
            <li className="italic text-text-muted/60">No suggestions available</li>
          )}
        </ul>
      </div>
    </div>
  );
}
