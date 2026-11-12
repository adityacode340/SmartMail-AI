import {
  HiOutlineEnvelope,
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineChartBar,
  HiOutlineArrowRight,
} from "react-icons/hi2";

function Login() {
  const handleGoogleLogin = () => {
    window.location.href =
      "http://localhost:5000/auth/google";
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* TOP BAR */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-xl text-white shadow-lg">
              ✉
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-800">
                SmartMail{" "}
                <span className="text-indigo-600">
                  AI
                </span>
              </h1>

              <p className="text-[10px] text-slate-400">
                Intelligent Gmail Assistant
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
            <HiOutlineShieldCheck className="h-5 w-5 text-emerald-500" />
            Secure Google Authentication
          </div>
        </div>
      </header>


      {/* MAIN */}
      <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-6 py-12 lg:px-8">

        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="max-w-xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-600">
              <HiOutlineSparkles className="h-4 w-4" />
              AI-Powered Email Classification
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-800 sm:text-5xl">
              Make your inbox
              <span className="text-indigo-600">
                {" "}smarter.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-500">
              SmartMail-AI connects with your Gmail account
              and uses artificial intelligence to organize,
              classify, and analyze your emails.
            </p>

            {/* FEATURES */}
            <div className="mt-8 space-y-4">

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
                  <HiOutlineSparkles className="h-5 w-5 text-indigo-600" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-700">
                    AI Email Classification
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Automatically categorize your emails
                    using the SmartMail-AI classification
                    system.
                  </p>
                </div>
              </div>


              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50">
                  <HiOutlineChartBar className="h-5 w-5 text-purple-600" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-700">
                    Smart Analytics
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Understand your inbox through categories,
                    statistics, and AI insights.
                  </p>
                </div>
              </div>


              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                  <HiOutlineShieldCheck className="h-5 w-5 text-emerald-600" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-700">
                    Secure Gmail Connection
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Connect through Google's OAuth
                    authentication without sharing your
                    Gmail password.
                  </p>
                </div>
              </div>

            </div>
          </div>


          {/* LOGIN CARD */}
          <div className="mx-auto w-full max-w-md">

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">

              {/* ICON */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
                <HiOutlineEnvelope className="h-8 w-8 text-indigo-600" />
              </div>

              <div className="mt-6 text-center">
                <h2 className="text-2xl font-bold text-slate-800">
                  Welcome to SmartMail-AI
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Connect your Gmail account to get started
                  with intelligent email analysis.
                </p>
              </div>


              {/* GOOGLE BUTTON */}
              <button
                onClick={handleGoogleLogin}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:shadow-md"
              >

                {/* GOOGLE LOGO */}
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M21.35 12.27c0-.71-.06-1.4-.18-2.05H12v3.88h5.22a4.46 4.46 0 0 1-1.94 2.93v2.43h3.14c1.84-1.7 2.93-4.2 2.93-7.19Z"
                  />

                  <path
                    fill="#34A853"
                    d="M12 21.6c2.63 0 4.84-.87 6.45-2.35l-3.14-2.43c-.87.58-1.98.92-3.31.92-2.54 0-4.7-1.72-5.47-4.03H3.28v2.5A9.74 9.74 0 0 0 12 21.6Z"
                  />

                  <path
                    fill="#FBBC05"
                    d="M6.53 13.71A5.85 5.85 0 0 1 6.22 12c0-.59.1-1.17.31-1.71V7.79H3.28A9.73 9.73 0 0 0 2.25 12c0 1.57.38 3.05 1.03 4.21l3.25-2.5Z"
                  />

                  <path
                    fill="#EA4335"
                    d="M12 6.26c1.43 0 2.7.49 3.71 1.45l2.78-2.78C16.83 3.36 14.63 2.4 12 2.4a9.74 9.74 0 0 0-8.72 5.39l3.25 2.5C7.3 7.98 9.46 6.26 12 6.26Z"
                  />
                </svg>

                Continue with Google

                <HiOutlineArrowRight className="ml-auto h-5 w-5 text-slate-400" />
              </button>


              {/* SECURITY */}
              <div className="mt-6 rounded-xl bg-slate-50 p-4">
                <div className="flex items-start gap-3">
                  <HiOutlineShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />

                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      Secure & Private
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-slate-400">
                      SmartMail-AI uses Google OAuth 2.0.
                      Your Gmail password is never requested
                      or stored by this application.
                    </p>
                  </div>
                </div>
              </div>


              <p className="mt-6 text-center text-[11px] leading-5 text-slate-400">
                By connecting your account, you authorize
                SmartMail-AI to access the Gmail information
                permitted by the Google authorization screen.
              </p>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}

export default Login;