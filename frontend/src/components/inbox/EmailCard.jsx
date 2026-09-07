import {
  HiOutlineStar,
  HiOutlineChevronRight,
} from "react-icons/hi2";

function EmailCard({ email, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-4 border-b border-slate-100 bg-white px-6 py-4 text-left transition-all duration-200 hover:bg-slate-50"
    >
      {/* Sender Avatar */}
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${email.avatarColor}`}
      >
        {email.sender.charAt(0).toUpperCase()}
      </div>

      {/* Email Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2">
            <p
              className={`truncate text-sm ${
                email.unread
                  ? "font-bold text-slate-800"
                  : "font-medium text-slate-600"
              }`}
            >
              {email.sender}
            </p>

            {email.unread && (
              <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-600" />
            )}
          </div>

          <span className="shrink-0 text-xs text-slate-400">
            {email.time}
          </span>
        </div>

        <div className="mt-1 flex items-center gap-2">
          <p
            className={`truncate text-sm ${
              email.unread
                ? "font-semibold text-slate-700"
                : "text-slate-500"
            }`}
          >
            {email.subject}
          </p>

          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${email.categoryColor}`}
          >
            {email.category}
          </span>
        </div>

        <p className="mt-1 truncate text-xs text-slate-400">
          {email.preview}
        </p>
      </div>

      {/* Priority */}
      <div className="hidden shrink-0 items-center gap-3 sm:flex">
        {email.priority === "High" && (
          <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-semibold text-red-500">
            High
          </span>
        )}

        <HiOutlineStar
          className={`h-5 w-5 ${
            email.starred
              ? "fill-yellow-400 text-yellow-400"
              : "text-slate-300"
          }`}
        />

        <HiOutlineChevronRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-500" />
      </div>
    </button>
  );
}

export default EmailCard;