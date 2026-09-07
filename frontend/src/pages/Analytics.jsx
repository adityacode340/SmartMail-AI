import {
  HiOutlineEnvelope,
  HiOutlineSparkles,
  HiOutlineExclamationTriangle,
  HiOutlineFlag,
} from "react-icons/hi2";

import CategoryChart from "../components/analytics/CategoryChart";
import PriorityChart from "../components/analytics/PriorityChart";
import WeeklyActivityChart from "../components/analytics/WeeklyActivityChart";

function Analytics() {
  return (
    <div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-800">
          Analytics
        </h1>

        <p className="mt-2 text-slate-500">
          Understand your email activity and AI classification results.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {/* Emails Analyzed */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Emails Analyzed
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                2,453
              </h3>

              <p className="mt-2 text-xs text-emerald-500">
                +18.2% this week
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
              <HiOutlineEnvelope className="h-6 w-6 text-indigo-600" />
            </div>

          </div>
        </div>

        {/* Classification Rate */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Classification Rate
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                98.4%
              </h3>

              <p className="mt-2 text-xs text-emerald-500">
                Excellent accuracy
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50">
              <HiOutlineSparkles className="h-6 w-6 text-purple-600" />
            </div>

          </div>
        </div>

        {/* Spam */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Spam Detected
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                238
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                9.7% of analyzed emails
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
              <HiOutlineExclamationTriangle className="h-6 w-6 text-red-500" />
            </div>

          </div>
        </div>

        {/* High Priority */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                High Priority
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                184
              </h3>

              <p className="mt-2 text-xs text-orange-500">
                Requires attention
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50">
              <HiOutlineFlag className="h-6 w-6 text-orange-500" />
            </div>

          </div>
        </div>

      </div>

      {/* Charts Row */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Category */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Email Categories
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Distribution of classified emails
            </p>
          </div>

          <CategoryChart />

        </div>

        {/* Priority */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Priority Distribution
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Emails grouped by priority level
            </p>
          </div>

          <PriorityChart />

        </div>

      </div>

      {/* Weekly Activity */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800">
            Weekly Email Activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Number of emails received during the last 7 days
          </p>
        </div>

        <WeeklyActivityChart />

      </div>

    </div>
  );
}

export default Analytics;