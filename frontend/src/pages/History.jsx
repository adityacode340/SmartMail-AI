import { useState } from "react";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineFunnel,
  HiOutlineArrowRight,
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

import { emails } from "../utils/emailData";

function History() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [result, setResult] = useState("All");

  const categories = [
    "All",
    "Work",
    "Personal",
    "Shopping",
    "Promotions",
    "Education",
    "Finance",
  ];

  const results = [
    "All",
    "Important",
    "Spam",
    "Normal",
  ];

  const filteredEmails = emails.filter((email) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      email.sender.toLowerCase().includes(searchText) ||
      email.subject.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" || email.category === category;

    const matchesResult =
      result === "All" ||
      email.result === result;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesResult
    );
  });

  return (
    <div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-800">
          History
        </h1>

        <p className="mt-2 text-slate-500">
          View your previous AI email classifications.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="flex flex-col gap-4 lg:flex-row">

          {/* Search */}
          <div className="relative flex-1">
            <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search sender or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white"
            />
          </div>

          {/* Category */}
          <div className="flex items-center gap-2">
            <HiOutlineFunnel className="h-5 w-5 text-slate-400" />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none focus:border-indigo-400"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Result */}
          <select
            value={result}
            onChange={(e) => setResult(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none focus:border-indigo-400"
          >
            {results.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* Result Count */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredEmails.length}
            </span>{" "}
            classifications
          </p>
        </div>
      </div>

      {/* History Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Desktop Header */}
        <div className="hidden border-b border-slate-100 bg-slate-50 px-6 py-4 md:grid md:grid-cols-12 md:gap-4">

          <div className="col-span-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Date
          </div>

          <div className="col-span-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Sender
          </div>

          <div className="col-span-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Subject
          </div>

          <div className="col-span-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Category
          </div>

          <div className="col-span-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Confidence
          </div>

          <div className="col-span-1" />
        </div>

        {/* Rows */}
        {filteredEmails.length > 0 ? (
          filteredEmails.map((email) => (
            <button
              key={email.id}
              onClick={() =>
                navigate(`/insights/${email.id}`)
              }
              className="grid w-full grid-cols-1 gap-3 border-b border-slate-100 px-6 py-5 text-left transition last:border-b-0 hover:bg-slate-50 md:grid-cols-12 md:items-center md:gap-4"
            >

              {/* Date */}
              <div className="md:col-span-2">
                <p className="text-xs font-medium text-slate-400 md:text-sm">
                  {email.date}
                </p>
              </div>

              {/* Sender */}
              <div className="flex items-center gap-3 md:col-span-3">

                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${email.avatarColor}`}
                >
                  {email.sender.charAt(0)}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-700">
                    {email.sender}
                  </p>

                  <p className="truncate text-xs text-slate-400">
                    {email.email}
                  </p>
                </div>

              </div>

              {/* Subject */}
              <div className="md:col-span-3">
                <p className="truncate text-sm text-slate-600">
                  {email.subject}
                </p>
              </div>

              {/* Category */}
              <div className="md:col-span-2">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${email.categoryColor}`}
                >
                  {email.category}
                </span>
              </div>

              {/* Confidence */}
              <div className="md:col-span-1">
                <p className="text-sm font-semibold text-slate-600">
                  {email.confidence}%
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden justify-end md:col-span-1 md:flex">
                <HiOutlineArrowRight className="h-5 w-5 text-slate-300" />
              </div>

            </button>
          ))
        ) : (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
              <HiOutlineMagnifyingGlass className="h-5 w-5 text-slate-400" />
            </div>

            <h3 className="mt-4 text-sm font-semibold text-slate-700">
              No classifications found
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Try changing your search or filters.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default History;