import {
  HiOutlineEnvelope,
  HiOutlineChevronRight,
} from "react-icons/hi2";

const emails = [
  {
    sender: "John Smith",
    subject: "Project Meeting Tomorrow",
    category: "Work",
    time: "10:42 AM",
    color: "bg-blue-100 text-blue-600",
  },
  {
    sender: "Amazon",
    subject: "Your order has been shipped",
    category: "Shopping",
    time: "9:18 AM",
    color: "bg-orange-100 text-orange-600",
  },
  {
    sender: "University",
    subject: "Assignment submission deadline",
    category: "Education",
    time: "Yesterday",
    color: "bg-purple-100 text-purple-600",
  },
  {
    sender: "Netflix",
    subject: "Your monthly subscription",
    category: "Promotions",
    time: "Yesterday",
    color: "bg-red-100 text-red-600",
  },
];

function RecentEmailCard() {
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

        <button className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700">
          View All
        </button>

      </div>

      {/* Emails */}
      <div className="divide-y divide-slate-100">

        {emails.map((email) => (
          <div
            key={email.subject}
            className="flex items-center gap-4 px-6 py-4 transition hover:bg-slate-50"
          >

            {/* Icon */}
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${email.color}`}
            >
              <HiOutlineEnvelope className="h-5 w-5" />
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">

              <div className="flex items-center justify-between gap-4">

                <p className="truncate text-sm font-semibold text-slate-800">
                  {email.sender}
                </p>

                <span className="shrink-0 text-xs text-slate-400">
                  {email.time}
                </span>

              </div>

              <div className="mt-1 flex items-center gap-2">

                <p className="truncate text-sm text-slate-500">
                  {email.subject}
                </p>

                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                  {email.category}
                </span>

              </div>

            </div>

            <HiOutlineChevronRight className="h-4 w-4 shrink-0 text-slate-300" />

          </div>
        ))}

      </div>

    </div>
  );
}

export default RecentEmailCard;