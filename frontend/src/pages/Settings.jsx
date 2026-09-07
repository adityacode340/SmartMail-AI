import { useState } from "react";

import {
  // eslint-disable-next-line no-unused-vars
  HiOutlineEnvelope,
  HiOutlineSparkles,
  HiOutlineBell,
  HiOutlineMoon,
  HiOutlineShieldCheck,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

function Settings() {
  const [aiEnabled, setAiEnabled] = useState(true);
  const [autoAnalyze, setAutoAnalyze] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [threshold, setThreshold] = useState(70);

  return (
    <div className="max-w-5xl">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-800">
          Settings
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your SmartMail AI preferences and Gmail connection.
        </p>
      </div>

      {/* Gmail Account */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 px-6 py-5">
          <h2 className="text-lg font-bold text-slate-800">
            Gmail Account
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Account currently connected to SmartMail AI.
          </p>
        </div>

        <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">
              A
            </div>

            <div>
              <p className="font-semibold text-slate-700">
                Aditya
              </p>

              <p className="text-sm text-slate-400">
                Gmail User
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />

            <span className="text-xs font-semibold text-emerald-600">
              Connected
            </span>
          </div>

        </div>
      </section>

      {/* AI Settings */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-2">

            <HiOutlineSparkles className="h-5 w-5 text-indigo-600" />

            <h2 className="text-lg font-bold text-slate-800">
              AI Classification
            </h2>

          </div>

          <p className="mt-1 text-sm text-slate-500">
            Configure how SmartMail AI analyzes your emails.
          </p>
        </div>

        {/* AI Toggle */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

          <div className="pr-6">
            <p className="font-medium text-slate-700">
              Enable AI Classification
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Allow SmartMail AI to automatically classify your emails.
            </p>
          </div>

          <button
            onClick={() => setAiEnabled(!aiEnabled)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
              aiEnabled
                ? "bg-indigo-600"
                : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                aiEnabled
                  ? "left-6"
                  : "left-1"
              }`}
            />
          </button>

        </div>

        {/* Auto Analyze */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

          <div className="pr-6">
            <p className="font-medium text-slate-700">
              Automatically Analyze New Emails
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Analyze new Gmail messages when they arrive.
            </p>
          </div>

          <button
            onClick={() => setAutoAnalyze(!autoAnalyze)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
              autoAnalyze
                ? "bg-indigo-600"
                : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                autoAnalyze
                  ? "left-6"
                  : "left-1"
              }`}
            />
          </button>

        </div>

        {/* Confidence */}
        <div className="px-6 py-5">

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-700">
                Confidence Threshold
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Only show AI predictions above this confidence level.
              </p>
            </div>

            <span className="rounded-lg bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-600">
              {threshold}%
            </span>
          </div>

          <input
            type="range"
            min="50"
            max="95"
            value={threshold}
            onChange={(e) =>
              setThreshold(Number(e.target.value))
            }
            className="mt-5 w-full accent-indigo-600"
          />

          <div className="mt-2 flex justify-between text-xs text-slate-400">
            <span>50%</span>
            <span>95%</span>
          </div>

        </div>

      </section>

      {/* Notifications */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 px-6 py-5">

          <div className="flex items-center gap-2">
            <HiOutlineBell className="h-5 w-5 text-indigo-600" />

            <h2 className="text-lg font-bold text-slate-800">
              Notifications
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Control SmartMail AI notifications.
          </p>

        </div>

        <div className="flex items-center justify-between px-6 py-5">

          <div className="pr-6">
            <p className="font-medium text-slate-700">
              AI Alerts
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Get notified about important or suspicious emails.
            </p>
          </div>

          <button
            onClick={() =>
              setNotifications(!notifications)
            }
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
              notifications
                ? "bg-indigo-600"
                : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                notifications
                  ? "left-6"
                  : "left-1"
              }`}
            />
          </button>

        </div>

      </section>

      {/* Appearance */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 px-6 py-5">

          <div className="flex items-center gap-2">
            <HiOutlineMoon className="h-5 w-5 text-indigo-600" />

            <h2 className="text-lg font-bold text-slate-800">
              Appearance
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Customize the appearance of SmartMail AI.
          </p>

        </div>

        <div className="flex items-center justify-between px-6 py-5">

          <div className="pr-6">
            <p className="font-medium text-slate-700">
              Dark Mode
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Use a darker appearance throughout the application.
            </p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
              darkMode
                ? "bg-indigo-600"
                : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                darkMode
                  ? "left-6"
                  : "left-1"
              }`}
          />
          </button>

        </div>

      </section>

      {/* Privacy */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex gap-4 px-6 py-6">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
            <HiOutlineShieldCheck className="h-6 w-6 text-emerald-600" />
          </div>

          <div>
            <h2 className="font-bold text-slate-800">
              Privacy & Security
            </h2>

            <p className="mt-1 text-sm leading-6 text-slate-500">
              SmartMail AI uses Gmail authorization to access the
              email information required for classification. Your
              Gmail password is never stored by SmartMail AI.
            </p>
          </div>

        </div>

      </section>

      {/* Disconnect */}
      <section className="rounded-2xl border border-red-100 bg-red-50 p-6">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="font-bold text-red-700">
              Gmail Connection
            </h2>

            <p className="mt-1 text-sm text-red-600">
              Disconnect your Gmail account from SmartMail AI.
            </p>
          </div>

          <button
            onClick={() =>
              alert("Gmail disconnect will be implemented with OAuth.")
            }
            className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
          >
            <HiOutlineArrowRightOnRectangle className="h-5 w-5" />
            Disconnect Gmail
          </button>

        </div>

      </section>

    </div>
  );
}

export default Settings;