// react
import { useState } from "react";

// react router dom
import { Outlet } from "react-router-dom";

// components
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Footer from "./Footer";

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = () => {
    setSidebarOpen(false);
    document.body.style.removeProperty("overflow");
  };

  return (
    <div className="min-h-screen bg-ink text-slate-200">
      <Sidebar open={sidebarOpen} onClose={closeSidebar} />
      <div className="min-h-screen md:pl-[270px]">
        <Topbar
          onMenu={() => {
            setSidebarOpen(true);
            document.body.style.cssText = `overflow: hidden;`;
          }}
        />
        <main className="mx-auto max-w-[1600px] p-4 sm:p-7 lg:p-9">
          <Outlet />

          <Footer />
        </main>
      </div>
    </div>
  );
}
