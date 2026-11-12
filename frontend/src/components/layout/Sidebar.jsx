import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { HiOutlineArrowPath } from "react-icons/hi2";

import { menuItems, logoutItem } from "../../routes/menuConfig";

function Sidebar({ collapsed, setCollapsed }) {
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const response = await fetch("http://localhost:5000/auth/logout", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Unable to logout.");
      }

      // Return to the Gmail connection/login page.
      navigate("/");
    } catch (error) {
      console.error("Logout Error:", error);

      alert("Unable to logout. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col bg-[#0F172A] text-white transition-all duration-300 ${
        collapsed ? "w-[80px]" : "w-[260px]"
      }`}
    >
      {/* LOGO */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`flex h-20 w-full items-center transition-all duration-300 hover:bg-slate-800/60 ${
          collapsed ? "justify-center px-0" : "px-6"
        }`}
        title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        <div
          className={`flex items-center transition-all duration-300 ${
            collapsed ? "justify-center" : "gap-3"
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-xl shadow-lg">
            ✉
          </div>

          <div
            className={`overflow-hidden whitespace-nowrap text-left transition-all duration-300 ${
              collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            }`}
          >
            <h1 className="text-lg font-bold tracking-tight">
              SmartMail <span className="text-indigo-400">AI</span>
            </h1>

            <p className="text-[10px] text-slate-400">
              Intelligent Gmail Assistant
            </p>
          </div>
        </div>
      </button>

      {/* NAVIGATION */}
      <nav className="mt-6 flex-1 px-4">
        <p
          className={`mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 transition-all duration-200 ${
            collapsed ? "h-0 overflow-hidden opacity-0" : "h-auto opacity-100"
          }`}
        >
          Main Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                title={collapsed ? item.title : ""}
                className={({ isActive }) =>
                  `group flex items-center rounded-xl py-3 text-sm font-medium transition-all duration-200 ${
                    collapsed ? "justify-center px-0" : "gap-3 px-4"
                  } ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" />

                <span
                  className={`whitespace-nowrap transition-all duration-200 ${
                    collapsed
                      ? "w-0 overflow-hidden opacity-0"
                      : "w-auto opacity-100"
                  }`}
                >
                  {item.title}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* LOGOUT */}
      <div className="border-t border-slate-800 p-4">
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          title={collapsed ? logoutItem.title : ""}
          className={`flex w-full items-center rounded-xl py-3 text-sm font-medium text-slate-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50 ${
            collapsed ? "justify-center px-0" : "gap-3 px-4"
          }`}
        >
          {loggingOut ? (
            <HiOutlineArrowPath className="h-5 w-5 shrink-0 animate-spin" />
          ) : (
            <logoutItem.icon className="h-5 w-5 shrink-0" />
          )}

          <span
            className={`whitespace-nowrap transition-all duration-200 ${
              collapsed ? "w-0 overflow-hidden opacity-0" : "w-auto opacity-100"
            }`}
          >
            {loggingOut ? "Logging out..." : logoutItem.title}
          </span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
