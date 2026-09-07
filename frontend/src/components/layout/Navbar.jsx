import {
  HiOutlineBell,
  HiOutlineMagnifyingGlass,
} from "react-icons/hi2";

function Navbar() {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-8 backdrop-blur-md">

      {/* Greeting */}
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Good Morning, Aditya 👋
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Here's what's happening with your emails today.
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <button className="rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
          <HiOutlineMagnifyingGlass className="h-5 w-5" />
        </button>

        {/* Notification */}
        <button className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
          <HiOutlineBell className="h-5 w-5" />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 font-semibold text-white">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Aditya
            </p>

            <p className="text-xs text-slate-500">
              Gmail User
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Navbar;