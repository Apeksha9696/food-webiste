import React from "react";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen flex bg-parchment">
      <Sidebar />
      <main className="flex-1 px-6 md:px-10 py-8 max-w-6xl">
        {children}
      </main>
    </div>
  );
}
