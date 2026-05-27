export default function ResultCard({ title, icon, items, color = "blue", type = "list" }) {
  const colorClasses = {
    green: "bg-white/3 border border-white/5 border-l-4 border-l-teal-accent shadow-[0_4px_24px_rgba(0,0,0,0.2)]",
    yellow: "bg-white/3 border border-white/5 border-l-4 border-l-warning-amber shadow-[0_4px_24px_rgba(0,0,0,0.2)]",
    red: "bg-white/3 border border-white/5 border-l-4 border-l-danger-red shadow-[0_4px_24px_rgba(0,0,0,0.2)]",
    blue: "bg-white/3 border border-white/5 border-l-4 border-l-violet-accent shadow-[0_4px_24px_rgba(0,0,0,0.2)]",
  };

  const titleColorClasses = {
    green: "text-teal-accent",
    yellow: "text-warning-amber",
    red: "text-danger-red",
    blue: "text-violet-accent",
  };

  return (
    <div className={`${colorClasses[color]} rounded-r-2xl p-5 mb-4`}>
      <div className="flex items-center mb-3">
        <span className="mr-3 text-xl filter drop-shadow-[0_0_4px_rgba(255,255,255,0.15)] select-none">{icon}</span>
        <h3 className={`text-base font-bold font-heading uppercase tracking-wider ${titleColorClasses[color]}`}>
          {title}
        </h3>
      </div>

      {type === "list" && (
        <ul className="space-y-2 text-text-muted text-sm font-body">
          {items && items.length > 0 ? (
            items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className={`font-bold ${titleColorClasses[color]}`}>•</span>
                <span>{item}</span>
              </li>
            ))
          ) : (
            <li className="italic text-text-muted/65">No items</li>
          )}
        </ul>
      )}

      {type === "text" && (
        <p className="text-text-muted text-sm font-body leading-relaxed">
          {items}
        </p>
      )}
    </div>
  );
}
