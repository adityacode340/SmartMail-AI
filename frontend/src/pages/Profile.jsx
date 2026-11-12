import { useEffect, useState } from "react";

import {
  HiOutlineEnvelope,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineCheckCircle,
  HiOutlineInformationCircle,
  HiOutlineUserCircle,
} from "react-icons/hi2";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/auth/profile", {
          credentials: "include",
        });

        if (response.status === 401) {
          throw new Error(
            "Your Gmail session has expired. Please connect Gmail again.",
          );
        }

        if (!response.ok) {
          throw new Error("Unable to load Google profile.");
        }

        const data = await response.json();

        setProfile(data);
      } catch (err) {
        console.error("Profile Error:", err);

        setError(err.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />

          <p className="mt-4 text-sm font-semibold text-slate-600">
            Loading profile...
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Fetching your Google account information.
          </p>
        </div>
      </div>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (error || !profile) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
            <HiOutlineUserCircle className="h-7 w-7 text-red-500" />
          </div>

          <h2 className="mt-4 text-xl font-bold text-slate-800">
            Unable to load profile
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {error || "Google profile information is unavailable."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      {/* ========================================
          PAGE HEADER
      ======================================== */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-800">
          Profile
        </h1>

        <p className="mt-2 text-slate-500">
          View your SmartMail-AI account and Gmail connection.
        </p>
      </div>

      {/* ========================================
          PROFILE HEADER
      ======================================== */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Cover */}

        <div className="h-32 bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600" />

        <div className="px-6 pb-7 sm:px-8">
          <div className="-mt-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            {/* Profile Information */}

            <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end">
              {/* Profile Picture */}

              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white bg-indigo-100 shadow-lg">
                {profile.picture ? (
                  <img
                    src={profile.picture}
                    alt={profile.name || "Profile"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <HiOutlineUserCircle className="h-16 w-16 text-indigo-500" />
                  </div>
                )}
              </div>

              {/* Name + Email */}

              <div className="min-w-0 pb-1">
                <h2 className="break-words text-2xl font-bold text-slate-800">
                  {profile.name || "Gmail User"}
                </h2>

                <p className="mt-1 break-all text-sm text-slate-500">
                  {profile.email || "Email unavailable"}
                </p>
              </div>
            </div>

            {/* Connection */}

            <div className="flex w-fit shrink-0 items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Gmail Connected
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          ACCOUNT INFORMATION + SECURITY
      ======================================== */}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Account Information */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
              <HiOutlineEnvelope className="h-5 w-5 text-indigo-600" />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">Account Information</h2>

              <p className="text-xs text-slate-400">Google account details</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {/* Name */}

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-400">Full Name</p>

              <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                {profile.name || "Not available"}
              </p>
            </div>

            {/* Email */}

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-400">
                Gmail Address
              </p>

              <p className="mt-1 break-all text-sm font-semibold text-slate-700">
                {profile.email || "Not available"}
              </p>
            </div>

            {/* Verification */}

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-400">
                Email Verification
              </p>

              <div className="mt-1 flex items-center gap-2">
                <HiOutlineCheckCircle className="h-4 w-4 text-emerald-500" />

                <span className="text-sm font-semibold text-emerald-600">
                  {profile.verifiedEmail ? "Verified" : "Not verified"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Security */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
              <HiOutlineShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Security & Authentication
              </h2>

              <p className="text-xs text-slate-400">
                Gmail connection security
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
              <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />

              <div>
                <p className="text-sm font-semibold text-emerald-700">
                  Google OAuth 2.0
                </p>

                <p className="mt-1 text-xs leading-5 text-emerald-600">
                  Your Gmail account is authenticated through Google's OAuth
                  authorization system.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-400">Gmail Access</p>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                SmartMail-AI uses the authorized Gmail connection to retrieve
                and analyze email messages.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-400">Password</p>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                SmartMail-AI does not require or store your Gmail password.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          SMARTMAIL AI FEATURES
      ======================================== */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50">
            <HiOutlineSparkles className="h-5 w-5 text-purple-600" />
          </div>

          <div>
            <h2 className="font-bold text-slate-800">SmartMail-AI Features</h2>

            <p className="text-xs text-slate-400">
              Intelligent Gmail assistance
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Classification */}

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
            <HiOutlineSparkles className="h-6 w-6 text-indigo-500" />

            <h3 className="mt-3 text-sm font-bold text-slate-700">
              AI Classification
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Automatically classifies recent Gmail messages into meaningful
              categories.
            </p>
          </div>

          {/* Gmail */}

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
            <HiOutlineEnvelope className="h-6 w-6 text-purple-500" />

            <h3 className="mt-3 text-sm font-bold text-slate-700">
              Gmail Integration
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Retrieves messages directly from your connected Gmail account.
            </p>
          </div>

          {/* Security */}

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
            <HiOutlineShieldCheck className="h-6 w-6 text-emerald-500" />

            <h3 className="mt-3 text-sm font-bold text-slate-700">
              Secure Authentication
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Uses Google OAuth instead of requiring your Gmail password.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================
          INFORMATION
      ======================================== */}

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
        <HiOutlineInformationCircle className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />

        <div>
          <p className="text-sm font-semibold text-indigo-800">
            Connected Google Account
          </p>

          <p className="mt-1 text-xs leading-5 text-indigo-600">
            This profile information is retrieved from the Google account
            currently authenticated with SmartMail-AI.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
