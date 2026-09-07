function StatCard({
  title,
  value,
  change,
  icon: Icon,
  iconBg,
  iconColor,
}) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-start justify-between">

        {/* Information */}
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>

          <p className="mt-2 text-xs">
            <span className="font-semibold text-emerald-500">
              {change}
            </span>

            <span className="ml-1 text-slate-400">
              from last week
            </span>
          </p>
        </div>

        {/* Icon */}
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>

      </div>
    </div>
  );
}

export default StatCard;