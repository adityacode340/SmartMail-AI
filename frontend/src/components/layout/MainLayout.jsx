import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Area */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "ml-[80px]" : "ml-[260px]"
        }`}
      >

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default MainLayout;