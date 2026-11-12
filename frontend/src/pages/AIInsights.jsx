import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";

import {
  HiOutlineArrowLeft,
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineFlag,
  HiOutlineCheckCircle,
  HiOutlineEnvelope,
} from "react-icons/hi2";

const getCategoryColor = (category) => {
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
};

const getConfidenceBand = (confidence) => {
  if (confidence >= 80) {
    return "High";
  }

  if (confidence >= 50) {
    return "Medium";
  }

  return "Low";
};

const getConfidenceColor = (band) => {
  switch (band) {
    case "High":
      return "bg-green-100 text-green-700";

    case "Medium":
      return "bg-orange-100 text-orange-700";

    default:
      return "bg-slate-100 text-slate-600";
  }
};

function AIInsights() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmail = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`http://localhost:5000/api/emails/${id}`, {
          credentials: "include",
        });

        if (response.status === 401) {
          throw new Error(
            "Your Gmail session has expired. Please connect Gmail again.",
          );
        }

        if (!response.ok) {
          throw new Error("Failed to fetch email");
        }

        const selectedEmail = await response.json();

        if (!selectedEmail) {
          throw new Error("Email not found");
        }

        const senderText = selectedEmail.sender || "Unknown Sender";

        const senderName = senderText.split("<")[0]?.trim() || "Unknown Sender";

        const category = selectedEmail.category || "Unclassified";

        const confidence = Number(selectedEmail.confidence || 0);

        const confidenceBand = getConfidenceBand(confidence);

        const cleanHtml = selectedEmail.bodyHtml
          ? DOMPurify.sanitize(selectedEmail.bodyHtml, {
              USE_PROFILES: {
                html: true,
              },
            })
          : "";

        const formattedEmail = {
          ...selectedEmail,

          sender: senderName,
          category,
          confidence,
          priority: confidenceBand,

          categoryColor: getCategoryColor(category),

          priorityColor: getConfidenceColor(confidenceBand),

          body:
            selectedEmail.body ||
            selectedEmail.snippet ||
            "No email content available.",

          bodyHtml: cleanHtml,

          date: selectedEmail.date
            ? new Date(selectedEmail.date).toLocaleDateString()
            : "",

          time: selectedEmail.date
            ? new Date(selectedEmail.date).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })
            : "",

          explanation: selectedEmail.feedback
            ? `You confirmed this email belongs in ${category}. The model originally predicted ${selectedEmail.feedback.originalCategory || category} with ${confidence.toFixed(2)}% confidence.`
            : `The AI model classified this email as ${category} with ${confidence.toFixed(2)}% confidence.`,

          suggestion:
            category === "Spam"
              ? "Review this message carefully before clicking links, opening attachments, or replying."
              : category === "Unclassified"
                ? "The message could not be confidently classified. Review the email manually."
                : `This email appears to belong to the ${category} category. Review the message according to its content and context.`,
        };

        setEmail(formattedEmail);
      } catch (err) {
        console.error("Error fetching email:", err);

        setError(err.message || "Unable to load email from the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmail();
  }, [id]);

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />

          <p className="mt-4 text-sm font-semibold text-slate-600">
            Loading email...
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Preparing AI classification details.
          </p>
        </div>
      </div>
    );
  }

  // =========================
  // ERROR
  // =========================

  if (error || !email) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
            <HiOutlineEnvelope className="h-6 w-6 text-slate-500" />
          </div>

          <h2 className="mt-4 text-xl font-bold text-slate-800">
            {error || "Email not found"}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            We could not retrieve this Gmail message.
          </p>

          <button
            onClick={() => navigate("/inbox")}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Back to Inbox
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      {/* =========================
          BACK BUTTON
      ========================= */}

      <button
        onClick={() => navigate("/inbox")}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
      >
        <HiOutlineArrowLeft className="h-5 w-5" />
        Back to Inbox
      </button>

      {/* =========================
          EMAIL HEADER
      ========================= */}

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            {/* Avatar */}

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-600">
              {email.sender.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="break-words text-2xl font-bold leading-8 text-slate-800">
                {email.subject || "No Subject"}
              </h1>

              <p className="mt-2 break-words text-sm font-medium text-slate-600">
                {email.sender}
              </p>

              {email.recipient && (
                <p className="mt-1 break-all text-xs leading-5 text-slate-400">
                  To: {email.recipient}
                </p>
              )}

              <p className="mt-2 text-xs text-slate-400">
                {email.date}
                {email.time && ` • ${email.time}`}
              </p>
            </div>
          </div>

          {/* Category */}

          <span
            className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${email.categoryColor}`}
          >
            {email.category}
          </span>
        </div>
      </div>

      {/* =========================
          AI SUMMARY CARDS
      ========================= */}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Category */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
              <HiOutlineSparkles className="h-5 w-5 text-indigo-600" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-slate-400">
                {email.feedback ? "Confirmed category" : "AI Category"}
              </p>

              <p className="mt-1 truncate font-bold text-slate-800">
                {email.category}
              </p>
            </div>
          </div>
        </div>

        {/* Confidence */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50">
              <HiOutlineShieldCheck className="h-5 w-5 text-green-600" />
            </div>

            <div>
              <p className="text-xs text-slate-400">AI Confidence</p>

              <p className="mt-1 font-bold text-slate-800">
                {email.confidence.toFixed(2)}%
              </p>
            </div>
          </div>
        </div>

        {/* Priority */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50">
              <HiOutlineFlag className="h-5 w-5 text-orange-500" />
            </div>

            <div>
              <p className="text-xs text-slate-400">Confidence band</p>

              <span
                className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${email.priorityColor}`}
              >
                {email.priority} confidence
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <div className="mt-6 grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-3">
        {/* =========================
            EMAIL CONTENT
        ========================= */}

        <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="font-bold text-slate-800">Email Content</h2>

            <p className="mt-1 text-xs text-slate-400">
              Original Gmail message
            </p>
          </div>

          {/* Important:
              No fixed height.
              Long text wraps.
              HTML content cannot escape card.
          */}

          <div className="min-w-0 max-w-full overflow-hidden px-6 py-6 sm:px-8">
            {email.bodyHtml ? (
              <div
                className="
                  email-body
                  min-w-0
                  max-w-full
                  overflow-x-auto
                  whitespace-normal
                  break-words
                  text-sm
                  leading-7
                  text-slate-700
                  [&_*]:max-w-full
                  [&_img]:h-auto
                  [&_img]:max-w-full
                  [&_table]:max-w-full
                  [&_table]:overflow-x-auto
                  [&_td]:break-words
                  [&_th]:break-words
                  [&_a]:break-all
                "
                dangerouslySetInnerHTML={{
                  __html: email.bodyHtml,
                }}
              />
            ) : (
              <div className="max-w-full whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm leading-7 text-slate-600">
                {email.body}
              </div>
            )}
          </div>
        </div>

        {/* =========================
            AI ANALYSIS
        ========================= */}

        <div className="min-w-0 space-y-6">
          {/* AI Explanation */}

          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
            <div className="flex items-center gap-2">
              <HiOutlineSparkles className="h-5 w-5 shrink-0 text-indigo-600" />

              <h2 className="font-bold text-slate-800">AI Explanation</h2>
            </div>

            <p className="mt-4 break-words text-sm leading-6 text-slate-600">
              {email.explanation}
            </p>
          </div>

          {/* Classification Details */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-slate-800">Classification Details</h2>

            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-500">Category</span>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${email.categoryColor}`}
                >
                  {email.category}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-500">Confidence</span>

                <span className="shrink-0 font-semibold text-slate-800">
                  {email.confidence.toFixed(2)}%
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-500">Confidence band</span>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${email.priorityColor}`}
                >
                  {email.priority} confidence
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-500">Model</span>

                <span className="shrink-0 font-semibold text-slate-800">
                  {email.modelVersion || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {Object.keys(email.probabilities || {}).length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-bold text-slate-800">Category Probabilities</h2>

              <div className="mt-5 space-y-4">
                {Object.entries(email.probabilities)
                  .sort(([, first], [, second]) => Number(second) - Number(first))
                  .map(([category, probability]) => {
                    const value = Math.max(0, Math.min(100, Number(probability) || 0));

                    return (
                      <div key={category}>
                        <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                          <span className="font-medium text-slate-600">{category}</span>
                          <span className="text-slate-500">{value.toFixed(2)}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-indigo-500"
                            style={{ width: `${value}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Suggested Action */}

          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
            <div className="flex items-center gap-2">
              <HiOutlineCheckCircle className="h-5 w-5 shrink-0 text-emerald-600" />

              <h2 className="font-bold text-slate-800">Suggested Action</h2>
            </div>

            <p className="mt-3 break-words text-sm font-semibold leading-6 text-emerald-700">
              {email.suggestion}
            </p>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              This suggestion is generated from the email's current AI
              classification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIInsights;
