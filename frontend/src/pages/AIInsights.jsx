import { useParams, useNavigate } from "react-router-dom";

import {
  HiOutlineArrowLeft,
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineFlag,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

import { emails } from "../utils/emailData";

function AIInsights() {
  const { id } = useParams();
  const navigate = useNavigate();

  const email = emails.find((item) => item.id === Number(id));

  if (!email) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="text-xl font-bold text-slate-800">
          Email not found
        </h2>

        <button
          onClick={() => navigate("/inbox")}
          className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to Inbox
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Back Button */}
      <button
        onClick={() => navigate("/inbox")}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
      >
        <HiOutlineArrowLeft className="h-5 w-5" />
        Back to Inbox
      </button>

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">

          <div>
            <div className="flex items-center gap-3">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold ${email.avatarColor}`}
              >
                {email.sender.charAt(0)}
              </div>

              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  {email.subject}
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  {email.sender} • {email.email}
                </p>
              </div>
            </div>
          </div>

          <span
            className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${email.categoryColor}`}
          >
            {email.category}
          </span>

        </div>
      </div>

      {/* AI Summary Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        {/* Category */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
              <HiOutlineSparkles className="h-5 w-5 text-indigo-600" />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                AI Category
              </p>

              <p className="mt-1 font-bold text-slate-800">
                {email.category}
              </p>
            </div>
          </div>
        </div>

        {/* Confidence */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
              <HiOutlineShieldCheck className="h-5 w-5 text-green-600" />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Confidence
              </p>

              <p className="mt-1 font-bold text-slate-800">
                {email.confidence}%
              </p>
            </div>
          </div>
        </div>

        {/* Priority */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
              <HiOutlineFlag className="h-5 w-5 text-orange-500" />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Priority
              </p>

              <p className="mt-1 font-bold text-slate-800">
                {email.priority}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Main Content */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Email */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">

          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="font-bold text-slate-800">
              Email Content
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {email.date} • {email.time}
            </p>
          </div>

          <div className="whitespace-pre-line px-6 py-6 text-sm leading-7 text-slate-600">
            {email.body}
          </div>

        </div>

        {/* AI Analysis */}
        <div className="space-y-6">

          {/* Explanation */}
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">

            <div className="flex items-center gap-2">
              <HiOutlineSparkles className="h-5 w-5 text-indigo-600" />

              <h2 className="font-bold text-slate-800">
                AI Explanation
              </h2>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              {email.explanation}
            </p>

          </div>

          {/* Keywords */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="font-bold text-slate-800">
              Detected Keywords
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {(email.keywords || []).map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                >
                  {keyword}
                </span>
              ))}
            </div>

          </div>

          {/* Suggested Action */}
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">

            <div className="flex items-center gap-2">
              <HiOutlineCheckCircle className="h-5 w-5 text-emerald-600" />

              <h2 className="font-bold text-slate-800">
                Suggested Action
              </h2>
            </div>

            <p className="mt-3 text-lg font-bold text-emerald-700">
              {email.suggestion}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Recommendation generated from email analysis.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AIInsights;