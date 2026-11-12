import {
  HiOutlineShieldCheck,
  HiOutlineExclamationTriangle,
  HiOutlineEnvelope,
  HiOutlineStar,
} from "react-icons/hi2";

function InboxHealthCard({
  totalEmails = 0,
  unreadEmails = 0,
  spamEmails = 0,
  importantEmails = 0,
}) {
  // Calculate a simple inbox health score from real Gmail data
  let score = 100;

  if (totalEmails > 0) {
    const unreadPercentage =
      (unreadEmails / totalEmails) * 100;

    const spamPercentage =
      (spamEmails / totalEmails) * 100;

    // Reduce score based on unread and spam levels
    score -= Math.min(unreadPercentage * 0.3, 30);
    score -= Math.min(spamPercentage * 2, 20);
  }

  score = Math.round(Math.max(0, Math.min(100, score)));

  const getHealthStatus = () => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Needs Attention";
    return "Poor";
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
          <HiOutlineShieldCheck className="h-5 w-5 text-emerald-600" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Inbox Health
          </h2>

          <p className="text-sm text-slate-500">
            Based on your current Gmail activity
          </p>
        </div>
      </div>

      {/* Score */}
      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            Overall Health
          </p>

          <h3 className="mt-1 text-3xl font-bold text-slate-800">
            {getHealthStatus()}
          </h3>
        </div>

        <div className="flex h-20 w-20 items-center justify-center rounded-full border-8 border-emerald-100">
          <span className="text-xl font-bold text-emerald-600">
            {score}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-5">
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${score}%` }}
          />
        </div>

        <div className="mt-2 flex justify-between text-xs text-slate-400">
          <span>0</span>
          <span>100</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-6 grid grid-cols-3 gap-3">

        {/* Unread */}
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <HiOutlineEnvelope className="h-4 w-4 text-orange-500" />

            <span className="text-xs text-slate-500">
              Unread
            </span>
          </div>

          <p className="mt-2 text-lg font-bold text-slate-800">
            {unreadEmails}
          </p>
        </div>

        {/* Spam */}
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <HiOutlineExclamationTriangle className="h-4 w-4 text-red-500" />

            <span className="text-xs text-slate-500">
              Spam
            </span>
          </div>

          <p className="mt-2 text-lg font-bold text-slate-800">
            {spamEmails}
          </p>
        </div>

        {/* Important */}
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <HiOutlineStar className="h-4 w-4 text-yellow-500" />

            <span className="text-xs text-slate-500">
              Important
            </span>
          </div>

          <p className="mt-2 text-lg font-bold text-slate-800">
            {importantEmails}
          </p>
        </div>

      </div>

      {/* Total */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-sm text-slate-500">
          Total inbox emails
        </span>

        <span className="font-semibold text-slate-700">
          {totalEmails}
        </span>
      </div>
    </div>
  );
}

export default InboxHealthCard;