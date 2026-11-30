/**
 * Central API helper.
 * Phase 1: localStorage-backed mock APIs.
 * Phase 2+: swap BASE_URL to Spring Boot (http://localhost:8080).
 */
const API = {
  BASE_URL: "http://localhost:8080/api",
  USE_MOCK: true,

  getToken() {
    const token = localStorage.getItem("cartnova_token");
    const expiresAt = Number(localStorage.getItem("cartnova_token_expires_at"));
    if (token && expiresAt && Date.now() >= expiresAt) {
      this.setToken(null);
      localStorage.removeItem("cartnova_user");
      localStorage.setItem("cartnova_session_expired", "1");
      return null;
    }
    return token;
  },

  setToken(token, expiresInMs) {
    if (token) {
      localStorage.setItem("cartnova_token", token);
      if (Number.isFinite(expiresInMs) && expiresInMs > 0) {
        localStorage.setItem("cartnova_token_expires_at", String(Date.now() + expiresInMs));
      } else {
        localStorage.removeItem("cartnova_token_expires_at");
      }
    } else {
      localStorage.removeItem("cartnova_token");
      localStorage.removeItem("cartnova_token_expires_at");
    }
  },

  async requestLive(path, options = {}) {
    const headers = {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {})
    };

    const token = this.getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    let response;
    try {
      response = await fetch(`${this.BASE_URL}${path}`, {
        ...options,
        headers
      });
    } catch (cause) {
      const error = new Error("Unable to connect to CartNova.");
      error.status = 0;
      error.cause = cause;
      throw error;
    }

    let data = {};
    try {
      data = await response.json();
    } catch (_) {
      data = {};
    }
    if (!response.ok) {
      if (response.status === 401 && path !== "/auth/login" && path !== "/auth/register") {
        Auth.logout(false);
        const loginPage = window.location.pathname.includes("/admin/") ? "../admin-login.html" : "login.html";
        window.location.href = `${loginPage}?reason=expired`;
      }
      const error = new Error(data.message || "Request failed.");
      error.status = response.status;
      error.data = data;
      throw error;
    }
    return data;
  },

  async request(path, options = {}) {
    if (this.USE_MOCK) {
      throw new Error("Mock mode: use domain modules instead of live API.");
    }
    return this.requestLive(path, options);
  }
};
