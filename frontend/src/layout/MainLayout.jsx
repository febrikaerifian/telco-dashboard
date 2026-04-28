import Sidebar from "./Sidebar";
import Dashboard from "../pages/Dashboard";
import { useState } from "react";

export default function MainLayout({ onLogout }) {
  const [page, setPage] = useState("dashboard");

  return (
    <>
      {/* 🔥 PASS onLogout KE SIDEBAR */}
      <Sidebar setPage={setPage} onLogout={onLogout} />

      <div className="content">
        <Dashboard />
      </div>
    </>
  );
}