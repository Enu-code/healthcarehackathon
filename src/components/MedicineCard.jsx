export default function MedicineCard({ name, purpose, dosage, warning }) {
  return (
    <div className="glass-card border border-white/8 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.25)] flex items-start gap-4 transition-all-custom hover:-translate-y-0.5 hover:border-white/12">
      {/* Icon left */}
      <div className="w-12 h-12 rounded-full bg-teal-accent/10 border border-teal-accent/15 flex items-center justify-center text-2xl flex-shrink-0 filter drop-shadow-[0_0_6px_rgba(45,212,191,0.2)] select-none">
        💊
      </div>

      {/* Content: name + dosage right, clean row layout */}
      <div className="flex-1 space-y-3">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="text-lg font-bold font-heading text-text-primary leading-snug">{name}</h3>
            <p className="text-xs text-text-muted font-body mt-0.5">{purpose}</p>
          </div>
          <span className="bg-teal-accent/10 text-teal-accent border border-teal-accent/20 px-3 py-1 rounded-full text-[10px] font-heading font-extrabold uppercase tracking-wider select-none">
            Rx
          </span>
        </div>

        <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider font-heading mb-0.5">Dosage</p>
            <p className="text-sm font-semibold text-text-primary font-mono">{dosage}</p>
          </div>

          {warning && (
            /* Warning badge: pill-shaped, amber/red soft fill, small icon */
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold font-body bg-warning-amber/10 text-warning-amber border border-warning-amber/20 self-start sm:self-center">
              <span className="text-sm select-none">⚠️</span>
              <span className="line-clamp-1 max-w-[200px]" title={warning}>{warning}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
