export function login(type) {
  localStorage.setItem("token", "care-connect-token");
  localStorage.setItem("loginType", type);
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("loginType");
}

export function isAuthenticated() {
  return !!localStorage.getItem("token");
}

export function getLoginType() {
  return localStorage.getItem("loginType");
}
