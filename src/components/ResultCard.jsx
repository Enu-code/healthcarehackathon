export default function ResultCard({ title, icon, items, color = "blue", type = "list" }) {
  const colorClasses = {
    green: "bg-green-50 border-green-200 text-green-700",
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-700",
    red: "bg-red-50 border-red-200 text-red-700",
    blue: "bg-blue-50 border-blue-200 text-blue-700",
  };

  const borderClasses = {
    green: "border-l-4 border-green-500",
    yellow: "border-l-4 border-yellow-500",
    red: "border-l-4 border-red-500",
    blue: "border-l-4 border-blue-500",
  };

  const titleColorClasses = {
    green: "text-green-600",
    yellow: "text-yellow-600",
    red: "text-red-600",
    blue: "text-blue-600",
  };

  const textColorClasses = {
    green: "text-green-900",
    yellow: "text-yellow-900",
    red: "text-red-900",
    blue: "text-blue-900",
  };

  return (
    <div className={`${colorClasses[color]} ${borderClasses[color]} rounded-lg p-5 mb-4`}>
      <div className="flex items-center mb-3">
        <span className="mr-3 text-xl">{icon}</span>
        <h3 className={`text-lg font-semibold ${titleColorClasses[color]}`}>
          {title}
        </h3>
      </div>

      {type === "list" && (
        <ul className={`space-y-2 ${textColorClasses[color]}`}>
          {items && items.length > 0 ? (
            items.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="mr-2">•</span>
                <span>{item}</span>
              </li>
            ))
          ) : (
            <li className="italic">No items</li>
          )}
        </ul>
      )}

      {type === "text" && (
        <p className={textColorClasses[color]}>
          {items}
        </p>
      )}
    </div>
  );
}
