import { useMemo, useState } from "react";
import {
  HiOutlineEnvelope,
  HiOutlineArrowPath,
} from "react-icons/hi2";

import SearchBar from "../components/inbox/SearchBar";
import EmailCard from "../components/inbox/EmailCard";
import { emails } from "../utils/emailData";
import { useNavigate } from "react-router-dom";


function Inbox() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const navigate = useNavigate();

  const filteredEmails = useMemo(() => {
    return emails.filter((email) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        email.sender.toLowerCase().includes(search) ||
        email.subject.toLowerCase().includes(search) ||
        email.preview.toLowerCase().includes(search);

      const matchesCategory =
        category === "All" || email.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, category]);

    const handleEmailClick = (email) => {
        navigate(`/insights/${email.id}`);
    };
  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">
              Inbox
            </h1>

            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              {emails.length} emails
            </span>
          </div>

          <p className="mt-2 text-slate-500">
            View and analyze your Gmail messages with AI.
          </p>
        </div>

        <button
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          onClick={() => console.log("Refresh clicked")}
        >
          <HiOutlineArrowPath className="h-5 w-5" />
          Refresh
        </button>
      </div>

      {/* Search and Filter */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        category={category}
        setCategory={setCategory}
      />

      {/* Inbox */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Inbox Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <HiOutlineEnvelope className="h-5 w-5 text-indigo-500" />

            <span className="text-sm font-semibold text-slate-700">
              Primary Inbox
            </span>
          </div>

          <span className="text-xs text-slate-400">
            {filteredEmails.length} shown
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