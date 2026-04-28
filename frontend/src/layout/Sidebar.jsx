import { useState } from "react";

export default function Sidebar({ setPage, onLogout }) {
  const [collapsed, setCollapsed] = useState(true);
  const [active, setActive] = useState("dashboard");

  const menus = [
    { key: "dashboard", icon: "bi-speedometer2", label: "Dashboard" },
    { key: "alarm", icon: "bi-bell-fill", label: "Alarm" },
    { key: "kpi", icon: "bi-graph-up-arrow", label: "KPI" },
    { key: "report", icon: "bi-file-earmark-bar-graph", label: "Report" }
  ];

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : "expanded"}`}>

      {/* WRAPPER FLEX FULL HEIGHT */}
      <div className="d-flex flex-column h-100 w-100">

        {/* TOGGLE */}
        <div className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          <i className="bi bi-list"></i>
        </div>

        {/* MENU */}
        <div>
          {menus.map((m) => (
            <div
              key={m.key}
              className={`sidebar-item ${active === m.key ? "active" : ""}`}
              onClick={() => {
                setActive(m.key);
                setPage(m.key);
              }}
            >
              <i className={`bi ${m.icon}`}></i>
              <span className="label">{m.label}</span>

              {/* TOOLTIP */}
              <div className="tooltip-menu">{m.label}</div>
            </div>
          ))}
        </div>

        {/* 🔥 LOGOUT DI BAWAH */}
        <div className="mt-auto w-100">
          <div
            className="sidebar-item text-danger"
            onClick={onLogout}
          >
            <i className="bi bi-box-arrow-right"></i>
            <span className="label">Logout</span>

            <div className="tooltip-menu">Logout</div>
          </div>
        </div>

      </div>
    </div>
  );
}