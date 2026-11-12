import { useEffect, useState } from "react";
import {
  HiOutlineSparkles,
  HiOutlineEnvelope,
  HiOutlineShieldCheck,
  HiOutlineChartBar,
  HiOutlineArrowRight,
  HiOutlineLightBulb,
} from "react-icons/hi2";

import { useNavigate } from "react-router-dom";

function InsightsOverview() {
  const navigate = useNavigate();

  const [statistics, setStatistics] = useState({
    totalEmails: 0,
    analyzedEmails: 0,
    spamEmails: 0,
    unreadEmails: 0,
    importantEmails: 0,
  });

  const [categories, setCategories] = useState([]);
  const [recentEmails, setRecentEmails] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ========================================
  // FETCH REAL DASHBOARD DATA
  // ========================================

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/api/dashboard", {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const data = await response.json();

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

        setRecentEmails(
          Array.isArray(data.recentEmails) ? data.recentEmails : [],
        );
      } catch (err) {
        console.error("Insights data error:", err);

        setError("Unable to load AI insights.");
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  // ========================================
  // CALCULATE AVERAGE CONFIDENCE
  // ========================================

  const analyzedEmails = recentEmails.filter(
    (email) => email.category && email.category !== "Unclassified",
  );

  const averageConfidence =
    analyzedEmails.length > 0
      ? Math.round(
          analyzedEmails.reduce(
            (sum, email) => sum + Number(email.confidence || 0),
            0,
          ) / analyzedEmails.length,
        )
      : 0;

  // ========================================
  // LOADING STATE
  // ========================================

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />

          <p className="mt-4 text-sm text-slate-500">Loading AI insights...</p>
        </div>
      </div>
    );
  }

  // ========================================
  // ERROR STATE
  // ========================================

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <p className="font-semibold text-red-700">{error}</p>

        <button
          onClick={() => window.location.reload()}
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

      {/* ========================================
          AI STATUS
      ======================================== */}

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
              SmartMail AI is analyzing messages from your connected Gmail
              account.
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

      {/* ========================================
          PERFORMANCE CARDS
      ======================================== */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* Emails Analyzed */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Emails Analyzed</p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                {statistics.analyzedEmails}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                Analyzed by SmartMail AI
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
              <p className="text-sm text-slate-500">Classified</p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                {analyzedEmails.length}
              </h3>

              <p className="mt-2 text-xs text-emerald-500">
                From recently analyzed emails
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
              <p className="text-sm text-slate-500">Spam Detected</p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                {statistics.spamEmails}
              </h3>

              <p className="mt-2 text-xs text-red-500">Detected in Gmail</p>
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
              <p className="text-sm text-slate-500">Avg. Confidence</p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                {averageConfidence}%
              </h3>

              <p className="mt-2 text-xs text-indigo-500">
                Based on recent classifications
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50">
              <HiOutlineSparkles className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          CLASSIFICATION SUMMARY
      ======================================== */}

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Categories */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">
            Classification Summary
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            How SmartMail AI categorized your analyzed emails.
          </p>

          <div className="mt-6 space-y-5">
            {categories.length === 0 ? (
              <p className="text-sm text-slate-400">
                No classification data available.
              </p>
            ) : (
              categories.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-600">
                      {item.name}
                    </span>

                    <span className="text-sm font-semibold text-slate-700">
                      {item.count}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                      style={{
                        width: `${item.percentage}%`,
                      }}
                    />
                  </div>

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {item.percentage}%
                  </p>
                </div>
              ))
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
            Suggestions based on your current email activity.
          </p>

          <div className="mt-5 space-y-3">
            {/* Spam */}
            {statistics.spamEmails > 0 && (
              <div className="rounded-xl bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-700">
                  Review spam messages
                </p>

                <p className="mt-1 text-xs leading-5 text-red-600">
                  SmartMail AI detected {statistics.spamEmails} message
                  {statistics.spamEmails !== 1 ? "s" : ""} classified as spam.
                </p>
              </div>
            )}

            {/* Unread */}
            {statistics.unreadEmails > 0 && (
              <div className="rounded-xl bg-orange-50 p-4">
                <p className="text-sm font-semibold text-orange-700">
                  Review unread emails
                </p>

                <p className="mt-1 text-xs leading-5 text-orange-600">
                  You currently have {statistics.unreadEmails} unread messages
                  in Gmail.
                </p>
              </div>
            )}

            {/* Organization */}
            <div className="rounded-xl bg-indigo-50 p-4">
              <p className="text-sm font-semibold text-indigo-700">
                Keep your inbox organized
              </p>

              <p className="mt-1 text-xs leading-5 text-indigo-600">
                SmartMail AI can help you quickly identify and organize
                different types of emails.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          RECENT CLASSIFICATIONS
      ======================================== */}

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Recent AI Classifications
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Recently analyzed emails from Gmail.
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
          {recentEmails.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <HiOutlineEnvelope className="mx-auto h-8 w-8 text-slate-300" />

              <p className="mt-3 text-sm text-slate-500">
                No recent classifications available.
              </p>
            </div>
          ) : (
            recentEmails.slice(0, 5).map((email) => (
              <button
                key={email.id}
                onClick={() => navigate(`/insights/${email.id}`)}
                className="flex w-full items-center gap-4 border-b border-slate-100 px-6 py-4 text-left transition hover:bg-slate-50"
              >
                {/* Avatar */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
                  {(email.sender || "?").charAt(0).toUpperCase()}
                </div>

                {/* Email */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-700">
                    {email.sender || "Unknown sender"}
                  </p>

                  <p className="mt-1 truncate text-xs text-slate-400">
                    {email.subject || "No subject"}
                  </p>
                </div>

                {/* Category */}
                <span className="hidden rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-semibold text-indigo-600 sm:block">
                  {email.category || "Unclassified"}
                </span>

                {/* Confidence */}
                <span className="hidden text-xs font-semibold text-slate-500 md:block">
                  {Number(email.confidence || 0).toFixed(1)}%
                </span>

                <HiOutlineArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default InsightsOverview;
