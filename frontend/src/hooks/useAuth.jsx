// src/hooks/useAuth.js
export function getRole() {
  return localStorage.getItem("role");
}
export function isLoggedIn() {
  return !!localStorage.getItem("token");
}
