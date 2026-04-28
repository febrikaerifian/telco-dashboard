import { useState } from "react";
import Login from "./pages/Login";
import MainLayout from "./layout/MainLayout";

function App() {
  // 🔥 ambil langsung dari localStorage (no flicker)
  const [isLogin, setIsLogin] = useState(() => {
    return localStorage.getItem("isLogin") === "true";
  });

  const handleLogin = () => {
    localStorage.setItem("isLogin", "true");
    setIsLogin(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLogin");
    setIsLogin(false);
  };

  return isLogin
    ? <MainLayout onLogout={handleLogout} />
    : <Login onLogin={handleLogin} />;
}

export default App;