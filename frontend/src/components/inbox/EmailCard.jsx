import { useState } from "react";
import { HiOutlineStar, HiOutlineChevronRight, HiOutlineCheckCircle } from "react-icons/hi2";

function EmailCard({ email, onClick, onFeedback, categories, feedbackSaving }) {
  const confidence = Number(email.confidence || 0);
  const [editing, setEditing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(email.category) ? email.category : categories[0],
  );
  const [applyToSender, setApplyToSender] = useState(true);

  const sendFeedback = async (category) => {
    const saved = await onFeedback(email.id, category, applyToSender);
    if (saved) setEditing(false);
  };

  return (
    <article className="border-b border-slate-100 bg-white px-4 py-2 transition-colors hover:bg-slate-50 sm:px-6">
      <button
        type="button"
        onClick={onClick}
        className="group flex w-full items-center gap-4 py-3 text-left"
      >
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
            email.avatarColor || "bg-indigo-100 text-indigo-600"
          }`}
        >
          {(email.sender || "U").charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center justify-between gap-4">
            <p className={`min-w-0 truncate text-sm ${email.unread ? "font-bold text-slate-800" : "font-medium text-slate-600"}`}>
              {email.sender || "Unknown sender"}
            </p>
            <span className="shrink-0 text-xs text-slate-400">{email.time}</span>
          </div>

          <div className="mt-1 flex min-w-0 items-center gap-2">
            <p className={`min-w-0 flex-1 truncate text-sm ${email.unread ? "font-semibold text-slate-700" : "text-slate-500"}`}>
              {email.subject || "No subject"}
            </p>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${email.categoryColor || "bg-slate-100 text-slate-600"}`}>
              {email.category || "Unclassified"}
            </span>
          </div>

          <p className="mt-1 truncate text-xs text-slate-400">
            {email.preview || "No preview available."}
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          {confidence > 0 && (
            <span className="hidden rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-500 md:inline-block">
              {confidence.toFixed(1)}%
            </span>
          )}
          <HiOutlineStar className={`h-5 w-5 ${email.starred ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
          <HiOutlineChevronRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-500" />
        </div>
      </button>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pb-3 pl-1 text-xs">
        {email.feedback ? (
          <p className="flex items-center gap-1.5 font-medium text-emerald-700" role="status">
            <HiOutlineCheckCircle className="h-4 w-4" />
            Confirmed as {email.feedback.category}
            {email.feedback.source === "sender_preference" && " based on your sender preference"}
          </p>
        ) : !editing ? (
          <>
            <span className="font-medium text-slate-500">Is this category right?</span>
            <label className="flex items-center gap-1.5 text-slate-500">
              <input type="checkbox" checked={applyToSender} onChange={(event) => setApplyToSender(event.target.checked)} />
              Remember for this sender
            </label>
            <button
              type="button"
              onClick={() => sendFeedback(email.category)}
              disabled={feedbackSaving || email.category === "Unclassified"}
              className="rounded-md px-2 py-1 font-semibold text-emerald-700 hover:bg-emerald-50 disabled:opacity-50"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory(
                  categories.includes(email.category) ? email.category : categories[0],
                );
                setEditing(true);
              }}
              disabled={feedbackSaving}
              className="rounded-md px-2 py-1 font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-50"
            >
              Change category
            </button>
          </>
        ) : null}

        {editing && (
          <div className="flex w-full flex-wrap items-center gap-2 pt-1">
            <label className="sr-only" htmlFor={`category-${email.id}`}>Correct category</label>
            <select
              id={`category-${email.id}`}
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
            >
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
            <label className="flex items-center gap-2 text-slate-500">
              <input type="checkbox" checked={applyToSender} onChange={(event) => setApplyToSender(event.target.checked)} />
              Learn this category for this sender
            </label>
            <button
              type="button"
              onClick={() => sendFeedback(selectedCategory)}
              disabled={feedbackSaving}
              className="rounded-lg bg-indigo-600 px-3 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {feedbackSaving ? "Saving…" : "Save correction"}
            </button>
            <button type="button" onClick={() => setEditing(false)} className="px-2 py-2 font-medium text-slate-500">
              Cancel
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default EmailCard;
