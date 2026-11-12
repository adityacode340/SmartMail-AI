import { useState } from "react";

import {
  HiOutlineCog6Tooth,
  HiOutlineBell,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineEnvelope,
  HiOutlineCheckCircle,
  HiOutlineInformationCircle,
} from "react-icons/hi2";

function readSavedSettings() {
  try {
    return JSON.parse(localStorage.getItem("smartmail-settings") || "{}") || {};
  } catch (error) {
    console.error("Unable to load saved settings:", error);
    return {};
  }
}

function Toggle({ enabled, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        enabled ? "bg-indigo-600" : "bg-slate-300"
      }`}
      aria-pressed={enabled}
      aria-label="Toggle setting"
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
          enabled ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

function Settings() {
  const [savedSettings] = useState(readSavedSettings);
  const [notifications, setNotifications] = useState(savedSettings.notifications ?? true);
  const [autoClassification, setAutoClassification] = useState(savedSettings.autoClassification ?? true);
  const [highPriorityAlerts, setHighPriorityAlerts] = useState(savedSettings.highPriorityAlerts ?? true);
  const [saveMessage, setSaveMessage] = useState("");

  const saveSettings = () => {
    const settings = {
      notifications,
      autoClassification,
      highPriorityAlerts,
    };

    localStorage.setItem("smartmail-settings", JSON.stringify(settings));

    setSaveMessage("Settings saved successfully.");

    setTimeout(() => {
      setSaveMessage("");
    }, 2500);
  };

  const resetSettings = () => {
    setNotifications(true);
    setAutoClassification(true);
    setHighPriorityAlerts(true);

    localStorage.removeItem("smartmail-settings");

    setSaveMessage("Settings reset to default.");

    setTimeout(() => {
      setSaveMessage("");
    }, 2500);
  };

  return (
    <div className="min-w-0">
      {/* HEADER */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50">
            <HiOutlineCog6Tooth className="h-6 w-6 text-indigo-600" />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">
              Settings
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your SmartMail-AI preferences.
            </p>
          </div>
        </div>
      </div>

      {/* SUCCESS MESSAGE */}
      {saveMessage && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
          <HiOutlineCheckCircle className="h-5 w-5 shrink-0 text-emerald-600" />

          <p className="text-sm font-semibold text-emerald-700">
            {saveMessage}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* EMAIL SETTINGS */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
              <HiOutlineEnvelope className="h-5 w-5 text-indigo-600" />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">Email & AI</h2>

              <p className="text-xs text-slate-400">
                Control email analysis behavior.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {/* AUTO CLASSIFICATION */}
            <div className="flex items-center justify-between gap-5 p-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-700">
                  Automatic Classification
                </h3>

                <p className="mt-1 max-w-md text-xs leading-5 text-slate-400">
                  Automatically analyze Gmail messages using the SmartMail-AI
                  classification service.
                </p>
              </div>

              <Toggle
                enabled={autoClassification}
                onChange={setAutoClassification}
              />
            </div>

            {/* NOTIFICATIONS */}
            <div className="flex items-center justify-between gap-5 p-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-700">
                  Email Notifications
                </h3>

                <p className="mt-1 max-w-md text-xs leading-5 text-slate-400">
                  Allow SmartMail-AI notification preferences to be enabled for
                  important email activity.
                </p>
              </div>

              <Toggle enabled={notifications} onChange={setNotifications} />
            </div>

            {/* HIGH PRIORITY */}
            <div className="flex items-center justify-between gap-5 p-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-700">
                  High Priority Alerts
                </h3>

                <p className="mt-1 max-w-md text-xs leading-5 text-slate-400">
                  Highlight messages that SmartMail-AI identifies as high
                  priority.
                </p>
              </div>

              <Toggle
                enabled={highPriorityAlerts}
                onChange={setHighPriorityAlerts}
              />
            </div>
          </div>
        </div>

        {/* SECURITY */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <HiOutlineShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">Security</h2>

              <p className="text-xs text-slate-400">
                Gmail authentication and access.
              </p>
            </div>
          </div>

          <div className="p-6">
            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5">
              <div className="flex items-start gap-3">
                <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />

                <div>
                  <p className="text-sm font-bold text-emerald-700">
                    Google OAuth 2.0
                  </p>

                  <p className="mt-1 text-xs leading-5 text-emerald-600">
                    Your Gmail account is connected using Google's OAuth
                    authentication system.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-400">
                  Password Storage
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  Not stored
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-400">
                  Gmail Access
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  Read-only
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-400">
                  Authentication
                </p>

                <p className="mt-1 text-sm font-semibold text-emerald-600">
                  Connected
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* NOTIFICATIONS */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">
              <HiOutlineBell className="h-5 w-5 text-purple-600" />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Notification Preferences
              </h2>

              <p className="text-xs text-slate-400">
                Configure how SmartMail-AI highlights activity.
              </p>
            </div>
          </div>

          <div className="p-6">
            <div className="rounded-xl bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Notifications
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {notifications
                      ? "Notifications are enabled."
                      : "Notifications are disabled."}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    notifications
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {notifications ? "Enabled" : "Disabled"}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Priority Alerts
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {highPriorityAlerts
                      ? "High priority alerts are enabled."
                      : "High priority alerts are disabled."}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    highPriorityAlerts
                      ? "bg-orange-50 text-orange-600"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {highPriorityAlerts ? "Enabled" : "Disabled"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SMARTMAIL INFORMATION */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">
              <HiOutlineSparkles className="h-5 w-5 text-purple-600" />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">SmartMail-AI</h2>

              <p className="text-xs text-slate-400">Application information.</p>
            </div>
          </div>

          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
              <span className="text-sm text-slate-500">Application</span>

              <span className="text-sm font-semibold text-slate-700">
                SmartMail-AI
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
              <span className="text-sm text-slate-500">Version</span>

              <span className="text-sm font-semibold text-slate-700">
                1.0.0
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
              <span className="text-sm text-slate-500">AI Classification</span>

              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                Active
              </span>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <HiOutlineInformationCircle className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />

              <p className="text-xs leading-5 text-indigo-600">
                SmartMail-AI connects to Gmail through Google OAuth and uses an
                AI classification service to analyze email messages.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={resetSettings}
          className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Reset Defaults
        </button>

        <button
          type="button"
          onClick={saveSettings}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default Settings;
