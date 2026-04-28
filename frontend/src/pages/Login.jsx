import { useState } from "react";
import { login } from "../services/auth";
import Swal from "sweetalert2"; // Import SweetAlert2
import "../styles/dashboard.css";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (login(username, password)) {
      onLogin();
    } else {
      // Notifikasi Cantik & Professional
      Swal.fire({
        icon: "error",
        title: "Access Denied",
        text: "Username atau Password yang Anda masukkan salah.",
        background: "#121f2d", // Menyesuaikan warna background card
        color: "#fff",
        iconColor: "#f27474",
        confirmButtonColor: "#0dcaf0",
        buttonsStyling: true,
        customClass: {
          popup: "glass-swal-popup", // Kita tambahkan class CSS custom
        },
      });
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="text-center mb-4">
          <div className="brand-icon mb-2">
            <span style={{ fontSize: "2.5rem" }}>🔐</span>
          </div>
          <h3 className="text-info fw-bold">Network Analytics Centralize</h3>
          <p className="text-white-50 small">Secure Access Portal</p>
        </div>

        <div className="mb-3">
          <label className="text-white-50 small mb-1">Username</label>
          <input
            className="form-control"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="text-white-50 small mb-1">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <button className="btn btn-info w-100 fw-bold" onClick={handleLogin}>
          LOG IN
        </button>

        <div className="mt-4 text-center">
          <small className="text-white-50">
            &copy; {new Date().getFullYear()} Network RF Center
          </small>
        </div>
      </div>
    </div>
  );
}
