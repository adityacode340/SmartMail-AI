import { useCallback, useEffect, useState } from "react";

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
  const [statistics, setStatistics] = useState({
    totalEmails: 0,
    analyzedEmails: 0,
    spamEmails: 0,
    unreadEmails: 0,
    importantEmails: 0,
  });

  const [categories, setCategories] = useState([]);
  const [confidenceBands, setConfidenceBands] = useState({ high: 0, medium: 0, low: 0 });
  const [weeklyActivity, setWeeklyActivity] = useState({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ========================================
  // FETCH REAL DATA
  // ========================================

  const fetchAnalytics = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:5000/api/dashboard", {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch analytics data");
      }

      const data = await response.json();

      setError("");
      setStatistics(
        data.statistics || {
          totalEmails: 0,
          analyzedEmails: 0,
          spamEmails: 0,
          unreadEmails: 0,
          importantEmails: 0,
        },
      );

      setCategories(Array.isArray(data.categories) ? data.categories : []);

      setConfidenceBands(data.confidenceBands || { high: 0, medium: 0, low: 0 });
      setWeeklyActivity(data.weeklyActivity || {});
    } catch (err) {
      console.error("Analytics error:", err);

      setError("Unable to load analytics data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(fetchAnalytics);
  }, [fetchAnalytics]);

  // ========================================
  // CLASSIFIED EMAILS
  // ========================================

  // ========================================
  // CLASSIFICATION RATE
  // ========================================

  const classificationRate =
    statistics.totalEmails > 0
      ? Math.round((statistics.analyzedEmails / statistics.totalEmails) * 100)
      : 0;

  // ========================================
  // MODEL CONFIDENCE BANDS
  // ========================================

  const confidenceCounts = confidenceBands;

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />

          <p className="mt-4 text-sm text-slate-500">Loading analytics...</p>
        </div>
      </div>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <p className="font-semibold text-red-700">{error}</p>

        <button
          onClick={() => {
            setLoading(true);
            fetchAnalytics();
          }}
          className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* ========================================
          HEADER
      ======================================== */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-800">
          Analytics
        </h1>

        <p className="mt-2 text-slate-500">
          Understand your email activity and AI classification results.
        </p>
      </div>

      {/* ========================================
          OVERVIEW CARDS
      ======================================== */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* Emails Analyzed */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Emails Analyzed
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                {statistics.analyzedEmails}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                Recent Gmail messages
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
                {classificationRate}%
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                Successfully classified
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
                {statistics.spamEmails}
              </h3>

              <p className="mt-2 text-xs text-slate-400">Gmail spam messages</p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
              <HiOutlineExclamationTriangle className="h-6 w-6 text-red-500" />
            </div>
          </div>
        </div>

        {/* High Confidence */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                High-Confidence Results
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                {confidenceCounts.high}
              </h3>

              <p className="mt-2 text-xs text-orange-500">
                Prediction confidence of 80% or higher
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50">
              <HiOutlineFlag className="h-6 w-6 text-orange-500" />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          CATEGORY + PRIORITY CHARTS
      ======================================== */}

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Category */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Email Categories
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              AI classification across your inbox
            </p>
          </div>

          <CategoryChart categories={categories} />
        </div>

        {/* Model confidence */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Model Confidence Bands
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Predictions grouped by model confidence
            </p>
          </div>

          <PriorityChart priorityCounts={confidenceCounts} />
        </div>
      </div>

      {/* ========================================
          WEEKLY / RECENT ACTIVITY
      ======================================== */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800">
            Recent Email Activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Message activity during the last seven days across your mailbox
          </p>
        </div>

        <WeeklyActivityChart activityCounts={weeklyActivity} />
      </div>
    </div>
  );
}

export default Analytics;
