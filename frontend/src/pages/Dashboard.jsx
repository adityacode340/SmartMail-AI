
import { useCallback, useEffect, useState } from "react";

import {
  HiOutlineEnvelope,
  HiOutlineSparkles,
  HiOutlineExclamationTriangle,
  HiOutlineClock,
} from "react-icons/hi2";

import StatCard from "../components/dashboard/StatCard";
import InboxHealthCard from "../components/dashboard/InboxHealthCard";
import RecentEmailCard from "../components/dashboard/RecentEmailCard";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ========================================
  // FETCH DASHBOARD DATA
  // ========================================

  const fetchDashboard = useCallback(async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/dashboard",
        {
          credentials: "include",
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 401) {
          throw new Error(
            errorData.message || "Please connect your Gmail account first."
          );
        }

        throw new Error(errorData.message || "Failed to load dashboard data.");
      }

      const data = await response.json();

      setError("");
      setDashboardData(data);
    } catch (err) {
      console.error("Dashboard Error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // ========================================
  // LOAD DASHBOARD
  // ========================================

  useEffect(() => {
    void Promise.resolve().then(fetchDashboard);
  }, [fetchDashboard]);

  // ========================================
  // LOADING STATE
  // ========================================

  if (loading) {
    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Your intelligent overview of Gmail activity.
          </p>
        </div>

        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />

            <p className="mt-4 text-sm font-medium text-slate-600">
              Loading your Gmail data...
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Analyzing your Gmail inbox with AI
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ========================================
  // ERROR STATE
  // ========================================

  if (error) {
    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Your intelligent overview of Gmail activity.
          </p>
        </div>

        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
          <HiOutlineExclamationTriangle className="mx-auto h-10 w-10 text-red-500" />

          <h2 className="mt-4 text-lg font-bold text-red-700">
            Unable to load dashboard
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>

          <button
            onClick={() => {
              setLoading(true);
              fetchDashboard();
            }}
            className="mt-5 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Try Again
          </button>
          <button
            onClick={() => {
              window.location.href = "http://localhost:5000/auth/google";
            }}
            className="ml-3 mt-5 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
          >
            Reconnect Gmail
          </button>
        </div>
      </div>
    );
  }

  const statistics = dashboardData?.statistics || {};
  const categories = dashboardData?.categories || [];
  const recentEmails = dashboardData?.recentEmails || [];

  // ========================================
  // MAIN DASHBOARD
  // ========================================

  return (
    <div>

      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">
              Dashboard
            </h1>

            <p className="mt-2 text-slate-500">
              Your intelligent overview of Gmail activity.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50"
          >
            Refresh
          </button>

        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Emails"
          value={statistics.totalEmails ?? 0}
          icon={HiOutlineEnvelope}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
        />

        <StatCard
          title="Analyzed"
          value={statistics.analyzedEmails ?? 0}
          icon={HiOutlineSparkles}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />

        <StatCard
          title="Spam Detected"
          value={statistics.spamEmails ?? 0}
          icon={HiOutlineExclamationTriangle}
          iconBg="bg-red-50"
          iconColor="text-red-500"
        />

        <StatCard
          title="Unread"
          value={statistics.unreadEmails ?? 0}
          icon={HiOutlineClock}
          iconBg="bg-orange-50"
          iconColor="text-orange-500"
        />

      </div>

      {/* Middle Section */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">

        <InboxHealthCard
          totalEmails={statistics.totalEmails ?? 0}
          unreadEmails={statistics.unreadEmails ?? 0}
          spamEmails={statistics.spamEmails ?? 0}
          importantEmails={statistics.importantEmails ?? 0}
          categories={categories}
        />

        {/* Category Distribution */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Category Distribution
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              AI classification across the latest 10 messages
            </p>
          </div>

          {categories.length === 0 ? (
            <div className="mt-8 rounded-xl bg-slate-50 p-6 text-center">
              <p className="text-sm text-slate-500">
                No classified emails available.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">

              {categories.map((category) => (
                <div key={category.name}>

                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium text-slate-600">
                      {category.name}
                    </span>

                    <span className="font-semibold text-slate-800">
                      {category.percentage}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                      style={{
                        width: `${category.percentage}%`,
                      }}
                    />
                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>

      {/* Recent Emails */}
      <div className="mt-6">
        <RecentEmailCard emails={recentEmails} />
      </div>

    </div>
  );
}

export default Dashboard;
