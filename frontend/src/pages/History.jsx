import { useCallback, useEffect, useMemo, useState } from "react";

import {
  HiOutlineClock,
  HiOutlineArrowPath,
  HiOutlineMagnifyingGlass,
  HiOutlineEnvelope,
  HiOutlineSparkles,
  HiOutlineExclamationTriangle,
} from "react-icons/hi2";

function History() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const fetchHistory = useCallback(async () => {
    try {
      let pageToken = null;
      const allEmails = [];
      do {
        const query = new URLSearchParams({ limit: "10" });
        if (pageToken) query.set("pageToken", pageToken);
        const response = await fetch(`http://localhost:5000/api/emails?${query}`, {
          credentials: "include",
        });
        if (response.status === 401) {
          throw new Error("Your Gmail session has expired. Please connect Gmail again.");
        }
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || "Unable to load analysis history.");
        }
        const data = await response.json();
        allEmails.push(...(Array.isArray(data) ? data : data.emails || []));
        setEmails([...allEmails]);
        // History uses the same recent batch as Inbox to avoid paging through the mailbox.
        pageToken = null;
      } while (pageToken);
      setError("");
    } catch (err) {
      console.error("History Error:", err);

      setError(err.message || "Unable to load analysis history.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(() => fetchHistory());
  }, [fetchHistory]);

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(emails.map((email) => email.category).filter(Boolean)),
    ];

    return ["All", ...uniqueCategories];
  }, [emails]);

  const filteredEmails = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return emails.filter((email) => {
      const matchesCategory = category === "All" || email.category === category;

      const matchesSearch =
        !searchText ||
        (email.subject || "").toLowerCase().includes(searchText) ||
        (email.sender || "").toLowerCase().includes(searchText) ||
        (email.snippet || "").toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [emails, search, category]);

  const getCategoryStyle = (categoryName) => {
    const styles = {
      Work: "bg-indigo-50 text-indigo-600",
      Education: "bg-purple-50 text-purple-600",
      Personal: "bg-emerald-50 text-emerald-600",
      Shopping: "bg-orange-50 text-orange-600",
      Promotions: "bg-yellow-50 text-yellow-700",
      Finance: "bg-cyan-50 text-cyan-600",
      Spam: "bg-red-50 text-red-600",
      Unclassified: "bg-slate-100 text-slate-500",
    };

    return styles[categoryName] || "bg-slate-100 text-slate-600";
  };

  const getPriority = (email) => {
    if (email.category === "Spam") {
      return {
        label: "High",
        style: "bg-red-50 text-red-600",
      };
    }

    if (email.category === "Work" || email.category === "Finance") {
      return {
        label: "Medium",
        style: "bg-orange-50 text-orange-600",
      };
    }

    return {
      label: "Low",
      style: "bg-emerald-50 text-emerald-600",
    };
  };

  const formatDate = (date) => {
    if (!date) return "Unknown date";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />

          <p className="mt-4 text-sm font-semibold text-slate-600">
            Loading analysis history...
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Fetching the latest 10 analyzed messages and their saved category feedback.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50">
              <HiOutlineClock className="h-6 w-6 text-indigo-600" />
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-800">
                History
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Review the latest 10 analyzed messages and your category feedback.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setRefreshing(true);
            fetchHistory();
          }}
          disabled={refreshing}
          className="flex w-fit items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <HiOutlineArrowPath
            className={`h-5 w-5 ${refreshing ? "animate-spin" : ""}`}
          />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* INFO BANNER */}
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
        <HiOutlineSparkles className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />

        <div>
          <p className="text-sm font-semibold text-indigo-800">
            Recent Mail Analysis
          </p>

          <p className="mt-1 text-xs leading-5 text-indigo-600">
            SmartMail-AI analyzes the 10 most recent messages when this page loads.
            Your category confirmations and sender preferences are saved for
            your Google account and applied again on future visits.
          </p>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="relative flex-1">
            <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search analyzed emails..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-5">
          <HiOutlineExclamationTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />

          <div>
            <p className="text-sm font-semibold text-red-700">
              Unable to load history
            </p>

            <p className="mt-1 text-xs leading-5 text-red-600">{error}</p>
          </div>
        </div>
      )}

      {/* SUMMARY */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-400">
            Analyzed Messages
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-800">
            {emails.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-400">Categories Found</p>

          <p className="mt-2 text-2xl font-bold text-slate-800">
            {Math.max(categories.length - 1, 0)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-400">Showing</p>

          <p className="mt-2 text-2xl font-bold text-indigo-600">
            {filteredEmails.length}
          </p>
        </div>
      </div>

      {/* EMAIL LIST */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-5">
          <h2 className="font-bold text-slate-800">Analysis Records</h2>

          <p className="mt-1 text-xs text-slate-400">
            Recently processed messages and their AI classifications.
          </p>
        </div>

        {filteredEmails.length === 0 ? (
          <div className="flex min-h-[300px] items-center justify-center px-6">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                <HiOutlineEnvelope className="h-7 w-7 text-slate-400" />
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-700">
                No analysis records found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
                Try changing your search or category filter, or refresh your
                Gmail messages.
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredEmails.map((email) => {
              const priority = getPriority(email);

              return (
                <div
                  key={email.id}
                  className="p-5 transition hover:bg-slate-50/70 sm:p-6"
                >
                  <div className="flex flex-col gap-4">
                    {/* TOP */}
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
                          <HiOutlineEnvelope className="h-5 w-5 text-indigo-600" />
                        </div>

                        <div className="min-w-0">
                          <h3 className="break-words text-sm font-bold text-slate-800">
                            {email.subject || "No Subject"}
                          </h3>

                          <p className="mt-1 break-all text-xs text-slate-500">
                            {email.sender || "Unknown sender"}
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 text-xs text-slate-400">
                        {formatDate(email.date)}
                      </p>
                    </div>

                    {/* PREVIEW */}
                    <p className="break-words text-sm leading-6 text-slate-500">
                      {email.snippet || "No email preview available."}
                    </p>

                    {/* BADGES */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getCategoryStyle(
                          email.category,
                        )}`}
                      >
                        {email.category || "Unclassified"}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${priority.style}`}
                      >
                        {priority.label} Priority
                      </span>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                        {Math.round(Number(email.confidence || 0))}% confidence
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
