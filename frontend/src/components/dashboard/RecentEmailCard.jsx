import {
  HiOutlineEnvelope,
  HiOutlineChevronRight,
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

function RecentEmailCard({ emails = [] }) {
  const navigate = useNavigate();

  const getCategoryStyle = (category) => {
    const styles = {
      Work: "bg-blue-100 text-blue-600",
      Education: "bg-purple-100 text-purple-600",
      Personal: "bg-green-100 text-green-600",
      Shopping: "bg-orange-100 text-orange-600",
      Promotions: "bg-yellow-100 text-yellow-600",
      Finance: "bg-cyan-100 text-cyan-600",
      Spam: "bg-red-100 text-red-600",
      Unclassified: "bg-slate-100 text-slate-500",
    };

    return (
      styles[category] ||
      "bg-indigo-100 text-indigo-600"
    );
  };

  const formatTime = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
      return dateString;
    }

    const now = new Date();

    const sameDay =
      date.toDateString() === now.toDateString();

    if (sameDay) {
      return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      });
    }

    return date.toLocaleDateString([], {
      day: "numeric",
      month: "short",
    });
  };

  const handleEmailClick = (emailId) => {
    navigate(`/insights/${emailId}`);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Recent Emails
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest analyzed messages
          </p>
        </div>

        <button
          onClick={() => navigate("/inbox")}
          className="text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
        >
          View All
        </button>
      </div>

      {/* Emails */}
      <div className="divide-y divide-slate-100">

        {emails.length === 0 ? (
          <div className="px-6 py-10 text-center">

            <HiOutlineEnvelope className="mx-auto h-8 w-8 text-slate-300" />

            <p className="mt-3 text-sm text-slate-500">
              No recent emails available.
            </p>

          </div>
        ) : (

          emails.map((email) => (

            <button
              key={email.id}
              onClick={() => handleEmailClick(email.id)}
              className="flex w-full items-center gap-4 px-6 py-4 text-left transition hover:bg-slate-50"
            >

              {/* Icon */}
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${getCategoryStyle(
                  email.category
                )}`}
              >
                <HiOutlineEnvelope className="h-5 w-5" />
              </div>

              {/* Email Content */}
              <div className="min-w-0 flex-1">

                <div className="flex items-center justify-between gap-4">

                  <p className="truncate text-sm font-semibold text-slate-800">
                    {email.sender || "Unknown sender"}
                  </p>

                  <span className="shrink-0 text-xs text-slate-400">
                    {formatTime(email.date)}
                  </span>

                </div>

                <div className="mt-1 flex items-center gap-2">

                  <p className="truncate text-sm text-slate-500">
                    {email.subject || "No subject"}
                  </p>

                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${getCategoryStyle(
                      email.category
                    )}`}
                  >
                    {email.category || "Unclassified"}
                  </span>

                </div>

              </div>

              {/* Arrow */}
              <HiOutlineChevronRight className="h-4 w-4 shrink-0 text-slate-300" />

            </button>

          ))
        )}

      </div>
    </div>
  );
}

export default RecentEmailCard;