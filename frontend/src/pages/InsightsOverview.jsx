import {
  HiOutlineSparkles,
  HiOutlineEnvelope,
  HiOutlineShieldCheck,
  HiOutlineChartBar,
  HiOutlineArrowRight,
  HiOutlineLightBulb,
} from "react-icons/hi2";

import { useNavigate } from "react-router-dom";
import { emails } from "../utils/emailData";

function InsightsOverview() {
  const navigate = useNavigate();

  const categoryCounts = emails.reduce((acc, email) => {
    acc[email.category] = (acc[email.category] || 0) + 1;
    return acc;
  }, {});

  const averageConfidence = Math.round(
    emails.reduce((sum, email) => sum + email.confidence, 0) /
      emails.length
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50">
            <HiOutlineSparkles className="h-6 w-6 text-indigo-600" />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">
              AI Insights
            </h1>

            <p className="mt-1 text-slate-500">
              Understand how SmartMail AI analyzes your emails.
            </p>
          </div>
        </div>
      </div>

      {/* AI Status */}
      <div className="mb-6 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-purple-50 p-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />

              <span className="text-sm font-semibold text-emerald-700">
                AI Engine Active
              </span>
            </div>

            <h2 className="mt-2 text-xl font-bold text-slate-800">
              Your emails are being intelligently analyzed
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              SmartMail AI automatically classifies emails and identifies
              important messages.
            </p>
          </div>

          <button
            onClick={() => navigate("/inbox")}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            View Inbox
            <HiOutlineArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Performance Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {/* Emails Analyzed */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Emails Analyzed
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                2,453
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                By SmartMail AI
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50">
              <HiOutlineEnvelope className="h-5 w-5 text-indigo-600" />
            </div>
          </div>
        </div>

        {/* Classified */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Classified
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                2,215
              </h3>

              <p className="mt-2 text-xs text-emerald-500">
                90.3% of analyzed
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
              <HiOutlineShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>
          </div>
        </div>

        {/* Spam */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Spam Detected
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                238
              </h3>

              <p className="mt-2 text-xs text-red-500">
                Requires review
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">
              <HiOutlineChartBar className="h-5 w-5 text-red-500" />
            </div>
          </div>
        </div>

        {/* Confidence */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Avg. Confidence
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                {averageConfidence}%
              </h3>

              <p className="mt-2 text-xs text-emerald-500">
                Strong predictions
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50">
              <HiOutlineSparkles className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </div>

      </div>

      {/* Classification Summary */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Categories */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">
            Classification Summary
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            How SmartMail AI categorized your recent emails.
          </p>

          <div className="mt-6 space-y-5">
            {Object.entries(categoryCounts).map(
              ([category, count]) => {
                const percentage = Math.round(
                  (count / emails.length) * 100
                );

                return (
                  <div key={category}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-600">
                        {category}
                      </span>

                      <span className="text-sm font-semibold text-slate-700">
                        {count}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-500"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <HiOutlineLightBulb className="h-5 w-5 text-amber-500" />

            <h2 className="text-lg font-bold text-slate-800">
              AI Recommendations
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Suggestions based on your email activity.
          </p>

          <div className="mt-5 space-y-3">

            <div className="rounded-xl bg-red-50 p-4">
              <p className="text-sm font-semibold text-red-700">
                Review spam messages
              </p>

              <p className="mt-1 text-xs leading-5 text-red-600">
                SmartMail AI detected multiple messages that may require
                spam review.
              </p>
            </div>

            <div className="rounded-xl bg-orange-50 p-4">
              <p className="text-sm font-semibold text-orange-700">
                Check high-priority emails
              </p>

              <p className="mt-1 text-xs leading-5 text-orange-600">
                Some emails have been identified as requiring your
                attention.
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-4">
              <p className="text-sm font-semibold text-indigo-700">
                Keep your inbox organized
              </p>

              <p className="mt-1 text-xs leading-5 text-indigo-600">
                AI classification can help you quickly separate work,
                personal, shopping and promotional emails.
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Recent Classifications */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Recent AI Classifications
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Recently analyzed emails.
            </p>
          </div>

          <button
            onClick={() => navigate("/inbox")}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all
          </button>
        </div>

        <div>
          {emails.slice(0, 5).map((email) => (
            <button
              key={email.id}
              onClick={() => navigate(`/insights/${email.id}`)}
              className="flex w-full items-center gap-4 border-b border-slate-100 px-6 py-4 text-left transition hover:bg-slate-50"
            >
              {/* Avatar */}
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${email.avatarColor}`}
              >
                {email.sender.charAt(0)}
              </div>

              {/* Email */}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-700">
                  {email.sender}
                </p>

                <p className="mt-1 truncate text-xs text-slate-400">
                  {email.subject}
                </p>
              </div>

              {/* Category */}
              <span
                className={`hidden rounded-full px-3 py-1 text-[10px] font-semibold sm:block ${email.categoryColor}`}
              >
                {email.category}
              </span>

              {/* Confidence */}
              <span className="hidden text-xs font-semibold text-slate-500 md:block">
                {email.confidence}%
              </span>

              <HiOutlineArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}

export default InsightsOverview;