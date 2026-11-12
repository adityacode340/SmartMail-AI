import { useSearchParams } from "react-router-dom";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  HiOutlineEnvelope,
  HiOutlineArrowPath,
  HiOutlineExclamationTriangle,
} from "react-icons/hi2";

import SearchBar from "../components/inbox/SearchBar";
import EmailCard from "../components/inbox/EmailCard";
import { useNavigate } from "react-router-dom";

function getCategoryColor(category) {
  switch (category) {
    case "Work":
      return "bg-indigo-100 text-indigo-700";

    case "Education":
      return "bg-purple-100 text-purple-700";

    case "Personal":
      return "bg-green-100 text-green-700";

    case "Shopping":
      return "bg-orange-100 text-orange-700";

    case "Promotions":
      return "bg-yellow-100 text-yellow-700";

    case "Finance":
      return "bg-cyan-100 text-cyan-700";

    case "Spam":
      return "bg-red-100 text-red-700";

    case "Unclassified":
      return "bg-slate-100 text-slate-600";

    default:
      return "bg-slate-100 text-slate-600";
  }
}

function getConfidenceBand(confidence) {
  const score = Number(confidence || 0);

  if (score >= 80) {
    return "High";
  }

  if (score >= 50) {
    return "Medium";
  }

  return "Low";
}

function Inbox() {
  const feedbackCategories = ["Education", "Finance", "Personal", "Promotions", "Shopping", "Work", "Spam"];
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [feedbackSavingId, setFeedbackSavingId] = useState(null);
  const [analysisProgress, setAnalysisProgress] = useState({ done: 0, total: 0 });

  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  const fetchEmails = useCallback(async () => {
    try {
      let pageToken = null;
      let total = 0;
      let done = 0;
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
          throw new Error(errorData.message || "Failed to fetch Gmail messages");
        }

        const data = await response.json();
        const pageEmails = Array.isArray(data) ? data : data.emails || [];
        total = pageEmails.length;
        setError("");

        const formattedEmails = pageEmails.map((email) => {
            const senderText = email.sender || "Unknown sender";

            const senderName =
              senderText.split("<")[0]?.trim() || "Unknown sender";

            const confidence = Number(email.confidence || 0);

            const emailCategory = email.category || "Unclassified";

            return {
              ...email,

              senderIdentity: email.sender,
              sender: senderName,

              preview: email.snippet || "No preview available.",

              time: email.date
                ? new Date(email.date).toLocaleTimeString([], {
                    hour: "numeric",
                    minute: "2-digit",
                  })
                : "",

              category: emailCategory,

              categoryColor: getCategoryColor(emailCategory),

              avatarColor: "bg-indigo-100 text-indigo-600",

              confidence,

              priority: getConfidenceBand(confidence),
            };
          });

        allEmails.push(...formattedEmails);
        done += formattedEmails.length;
        setEmails([...allEmails]);
        setAnalysisProgress({ done, total });
        // Load one recent batch per refresh to stay within Gmail's per-user quota.
        pageToken = null;
      } while (pageToken);
    } catch (err) {
      console.error("Error fetching emails:", err);
      setError(err.message || "Unable to load emails from the server.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(fetchEmails);
  }, [fetchEmails]);

  const availableCategories = useMemo(() => {
    const categories = emails.map((email) => email.category).filter(Boolean);

    return [...new Set(categories)];
  }, [emails]);

  const filteredEmails = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return emails.filter((email) => {
      const matchesSearch =
        !search ||
        (email.sender || "").toLowerCase().includes(search) ||
        (email.subject || "").toLowerCase().includes(search) ||
        (email.preview || "").toLowerCase().includes(search);

      const matchesCategory = category === "All" || email.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [emails, searchTerm, category]);

  const handleEmailClick = (email) => {
    navigate(`/insights/${email.id}`);
  };

  const handleFeedback = async (emailId, category, applyToSender) => {
    const targetEmail = emails.find((email) => email.id === emailId);
    if (!targetEmail) return;

    try {
      setFeedbackSavingId(emailId);
      setFeedbackError("");
      const response = await fetch(`http://localhost:5000/api/emails/${encodeURIComponent(emailId)}/feedback`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, applyToSender }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to save feedback.");

      setEmails((currentEmails) => currentEmails.map((email) => {
        const sameSender = applyToSender && email.senderIdentity === targetEmail.senderIdentity;
        if (email.id !== emailId && !sameSender) return email;
        const source = email.id === emailId ? "user_feedback" : "sender_preference";
        return {
          ...email,
          category,
          categoryColor: getCategoryColor(category),
          priority: getConfidenceBand(email.confidence),
          feedback: { category, source, confirmed: true, originalCategory: email.category },
        };
      }));
      return true;
    } catch (err) {
      setFeedbackError(err.message || "Unable to save feedback.");
      return false;
    } finally {
      setFeedbackSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />

          <p className="mt-4 text-sm font-medium text-slate-600">
            Loading Gmail messages...
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Analyzing the latest 10 messages. {analysisProgress.done > 0 && `${analysisProgress.done.toLocaleString()} analyzed${analysisProgress.total ? ` of ${analysisProgress.total.toLocaleString()}` : ""}.`}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="max-w-md rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <HiOutlineExclamationTriangle className="h-6 w-6 text-red-600" />
          </div>

          <h2 className="mt-4 text-lg font-bold text-red-700">
            Unable to load Inbox
          </h2>

          <p className="mt-2 text-sm leading-6 text-red-600">{error}</p>

          <button
            onClick={() => fetchEmails()}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">
              Inbox
            </h1>

            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              Latest {emails.length} analyzed
            </span>
          </div>

          <p className="mt-2 text-slate-500">
            Review AI categories for your 10 most recent Gmail messages.
          </p>
        </div>

        <button
          onClick={() => {
            setRefreshing(true);
            setAnalysisProgress({ done: 0, total: 0 });
            fetchEmails();
          }}
          disabled={refreshing}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <HiOutlineArrowPath
            className={`h-5 w-5 ${refreshing ? "animate-spin" : ""}`}
          />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Search and Filter */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        category={category}
        setCategory={setCategory}
        categories={availableCategories}
      />

      {feedbackError && (
        <p className="mt-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {feedbackError}
        </p>
      )}

      {/* Inbox */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Inbox Header */}
        <div className="flex flex-col gap-2 border-b border-slate-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <HiOutlineEnvelope className="h-5 w-5 text-indigo-500" />

            <span className="text-sm font-semibold text-slate-700">
              All Mail
            </span>
          </div>

          <span className="text-xs text-slate-400">
            {filteredEmails.length} of {emails.length} shown
          </span>
        </div>

        {/* Emails */}
        {filteredEmails.length > 0 ? (
          <div>
            {filteredEmails.map((email) => (
              <EmailCard
                key={email.id}
                email={email}
                onClick={() => handleEmailClick(email)}
                onFeedback={handleFeedback}
                categories={feedbackCategories}
                feedbackSaving={feedbackSavingId === email.id}
              />
            ))}
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <HiOutlineEnvelope className="mx-auto h-12 w-12 text-slate-300" />

            <h3 className="mt-4 text-lg font-semibold text-slate-700">
              No emails found
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Try changing your search or category filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Inbox;
