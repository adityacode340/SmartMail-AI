import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  HiOutlineBell,
  HiOutlineMagnifyingGlass,
  HiOutlineUserCircle,
  HiOutlineCog6Tooth,
  HiOutlineArrowRightOnRectangle,
  HiOutlineSparkles,
  HiOutlineEnvelope,
} from "react-icons/hi2";

function Navbar() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchText, setSearchText] = useState("");

  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  // ========================================
  // GET GOOGLE PROFILE
  // ========================================

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("http://localhost:5000/auth/profile", {
          credentials: "include",
        });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        setProfile(data);
      } catch (error) {
        console.error("Navbar Profile Error:", error);
      }
    };

    fetchProfile();
  }, []);

  // ========================================
  // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
  // ========================================

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ========================================
  // DYNAMIC GREETING
  // ========================================

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) {
      return "Good Morning";
    }

    if (hour < 17) {
      return "Good Afternoon";
    }

    return "Good Evening";
  };

  // ========================================
  // USER NAME
  // ========================================

  const getFirstName = () => {
    if (!profile?.name) {
      return "Aditya";
    }

    return profile.name.split(" ")[0];
  };

  // ========================================
  // PROFILE INITIAL
  // ========================================

  const getInitial = () => {
    if (!profile?.name) {
      return "A";
    }

    return profile.name.charAt(0).toUpperCase();
  };

  // ========================================
  // GLOBAL SEARCH
  // ========================================

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchText.trim();

    if (!query) {
      navigate("/inbox");
      return;
    }

    navigate(`/inbox?search=${encodeURIComponent(query)}`);

    setShowSearch(false);
    setSearchText("");
  };

  // ========================================
  // LOGOUT
  // ========================================

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/auth/logout", {
        credentials: "include",
      });

      navigate("/");
    } catch (error) {
      console.error("Logout Error:", error);

      alert("Unable to logout. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-8 backdrop-blur-md">
      {/* ================================== */}
      {/* GREETING */}
      {/* ================================== */}

      <div className="min-w-0">
        <h2 className="truncate text-xl font-bold text-slate-800">
          {getGreeting()}, {getFirstName()} 👋
        </h2>

        <p className="mt-1 hidden text-sm text-slate-500 sm:block">
          Here's what's happening with your emails today.
        </p>
      </div>

      {/* ================================== */}
      {/* RIGHT SIDE */}
      {/* ================================== */}

      <div className="flex items-center gap-2 sm:gap-4">
        {/* ================================== */}
        {/* SEARCH */}
        {/* ================================== */}

        <div className="relative">
          <button
            onClick={() => {
              setShowSearch(!showSearch);
              setShowNotifications(false);
              setShowProfile(false);
            }}
            className={`rounded-xl p-2.5 transition ${
              showSearch
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            }`}
            title="Search emails"
          >
            <HiOutlineMagnifyingGlass className="h-5 w-5" />
          </button>

          {showSearch && (
            <div className="absolute right-0 top-14 w-[300px] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:w-[360px]">
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    autoFocus
                    type="text"
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="Search emails..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Search
                </button>
              </form>

              <p className="mt-2 px-1 text-[11px] text-slate-400">
                Search by sender, subject, or email preview.
              </p>
            </div>
          )}
        </div>

        {/* ================================== */}
        {/* NOTIFICATIONS */}
        {/* ================================== */}

        <div ref={notificationRef} className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowSearch(false);
              setShowProfile(false);
            }}
            className={`relative rounded-xl p-2.5 transition ${
              showNotifications
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            }`}
            title="Notifications"
          >
            <HiOutlineBell className="h-5 w-5" />

            {/* Notification dot */}
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-14 w-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Notifications
                  </h3>

                  <p className="mt-0.5 text-[11px] text-slate-400">
                    SmartMail-AI activity
                  </p>
                </div>

                <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-semibold text-red-500">
                  3 New
                </span>
              </div>

              {/* Notification 1 */}
              <div className="flex gap-3 border-b border-slate-100 p-4 transition hover:bg-slate-50">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
                  <HiOutlineSparkles className="h-4 w-4 text-indigo-600" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    AI Analysis Complete
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-slate-400">
                    Recent Gmail messages have been analyzed by SmartMail-AI.
                  </p>

                  <p className="mt-1 text-[10px] text-slate-300">Recently</p>
                </div>
              </div>

              {/* Notification 2 */}
              <div className="flex gap-3 border-b border-slate-100 p-4 transition hover:bg-slate-50">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50">
                  <HiOutlineEnvelope className="h-4 w-4 text-orange-500" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Inbox Updated
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-slate-400">
                    Your latest Gmail messages are available in the Inbox.
                  </p>

                  <p className="mt-1 text-[10px] text-slate-300">Recently</p>
                </div>
              </div>

              {/* Notification 3 */}
              <div className="flex gap-3 p-4 transition hover:bg-slate-50">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50">
                  <HiOutlineBell className="h-4 w-4 text-red-500" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Priority Monitoring Active
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-slate-400">
                    SmartMail-AI is monitoring your analyzed emails for priority
                    classification.
                  </p>

                  <p className="mt-1 text-[10px] text-slate-300">Active</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ================================== */}
        {/* PROFILE */}
        {/* ================================== */}

        <div
          ref={profileRef}
          className="relative border-l border-slate-200 pl-3 sm:pl-5"
        >
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowSearch(false);
              setShowNotifications(false);
            }}
            className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-slate-50"
          >
            {/* Avatar */}
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-purple-600">
              {profile?.picture ? (
                <img
                  src={profile.picture}
                  alt={profile.name || "Profile"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-semibold text-white">
                  {getInitial()}
                </div>
              )}
            </div>

            {/* Name */}
            <div className="hidden text-left sm:block">
              <p className="max-w-[120px] truncate text-sm font-semibold text-slate-800">
                {getFirstName()}
              </p>

              <p className="max-w-[150px] truncate text-xs text-slate-500">
                {profile?.email || "Gmail User"}
              </p>
            </div>
          </button>

          {/* PROFILE DROPDOWN */}
          {showProfile && (
            <div className="absolute right-0 top-14 w-[250px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              {/* User */}
              <div className="border-b border-slate-100 p-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-purple-600">
                    {profile?.picture ? (
                      <img
                        src={profile.picture}
                        alt={profile.name || "Profile"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-semibold text-white">
                        {getInitial()}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-800">
                      {profile?.name || "Gmail User"}
                    </p>

                    <p className="truncate text-xs text-slate-400">
                      {profile?.email || "Gmail account"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Profile */}
              <button
                onClick={() => {
                  navigate("/profile");
                  setShowProfile(false);
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50"
              >
                <HiOutlineUserCircle className="h-5 w-5" />
                Profile
              </button>

              {/* Settings */}
              <button
                onClick={() => {
                  navigate("/settings");
                  setShowProfile(false);
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50"
              >
                <HiOutlineCog6Tooth className="h-5 w-5" />
                Settings
              </button>

              {/* Logout */}
              <div className="border-t border-slate-100">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 transition hover:bg-red-50"
                >
                  <HiOutlineArrowRightOnRectangle className="h-5 w-5" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
