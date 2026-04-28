export const login = (username, password) => {
  // 🔥 hardcode dulu (nanti bisa pindah ke backend)
  if (username === "admin" && password === "telco123") {
    localStorage.setItem("isLogin", "true");
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem("isLogin");
};

export const isAuthenticated = () => {
  return localStorage.getItem("isLogin") === "true";
};