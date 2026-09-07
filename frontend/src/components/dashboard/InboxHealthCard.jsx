function InboxHealthCard() {
  const score = 87;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Inbox Health
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your inbox organization score
          </p>
        </div>

        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
          Excellent
        </span>
      </div>

      {/* Score */}
      <div className="mt-6 flex items-center gap-6">

        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-[10px] border-indigo-100">
          <div className="absolute inset-0 rounded-full border-[10px] border-indigo-600 border-r-transparent border-b-transparent rotate-45" />

          <div className="text-center">
            <p className="text-3xl font-bold text-slate-800">
              {score}
            </p>

            <p className="text-xs text-slate-400">
              / 100
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 space-y-3">

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">
              High priority
            </span>

            <span className="font-semibold text-slate-800">
              4
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">
              Spam detected
            </span>

            <span className="font-semibold text-red-500">
              12
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">
              Promotions
            </span>

            <span className="font-semibold text-orange-500">
              18
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default InboxHealthCard;