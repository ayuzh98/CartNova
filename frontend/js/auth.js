/**
 * Authentication is verified by the Spring API. The browser only keeps the
 * signed API token and a non-authoritative profile snapshot for the UI.
 */
const Auth = {
  STORAGE_KEY: "cartnova_user",
  USERS_KEY: "cartnova_users",

  clearLegacyCredentials() {
    localStorage.removeItem(this.USERS_KEY);
    const token = localStorage.getItem("cartnova_token");
    if (token && token.startsWith("demo-token-")) {
      API.setToken(null);
      localStorage.removeItem(this.STORAGE_KEY);
    }
    if (!API.getToken()) localStorage.removeItem(this.STORAGE_KEY);
  },

  getCurrentUser() {
    if (!API.getToken()) return null;
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      localStorage.removeItem(this.STORAGE_KEY);
      return null;
    }
  },

  isLoggedIn() {
    return Boolean(API.getToken());
  },

  isAdmin() {
    const user = this.getCurrentUser();
    return Boolean(user && user.role === "ADMIN");
  },

  getOrdersStorageKey(user = this.getCurrentUser()) {
    if (!user || !user.id || !user.email) throw new Error("Please log in first.");
    return `cartnova_orders_${user.id}_${encodeURIComponent(user.email.toLowerCase())}`;
  },

  async register({ name, email, password, phone, termsAccepted }) {
    if (!termsAccepted) throw new Error("Please accept the terms and conditions.");
    const response = await API.requestLive("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        fullName: name.trim(),
        email: email.trim(),
        password,
        phone: phone.trim(),
        termsAccepted: Boolean(termsAccepted)
      })
    });
    if (!response.user || response.user.role !== "CUSTOMER") {
      throw new Error("Unable to create a customer account.");
    }
    this._persistSession(response);
    return this.getCurrentUser();
  },

  async login(email, password, expectedRole) {
    const response = await API.requestLive("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: email.trim(), password })
    });
    if (!response.user || (expectedRole && response.user.role !== expectedRole)) {
      const error = new Error("This account does not have access to this sign-in portal.");
      error.code = "ROLE_MISMATCH";
      throw error;
    }
    this._persistSession(response);
    return this.getCurrentUser();
  },

  async verifySession() {
    if (!API.getToken()) {
      const error = new Error("Session expired.");
      error.status = 401;
      throw error;
    }
    const user = await API.requestLive("/auth/me");
    this._persistUser(user);
    return this.getCurrentUser();
  },

  async requireAuth(redirectTo = "login.html") {
    if (!API.getToken()) {
      const expired = localStorage.getItem("cartnova_session_expired") === "1";
      localStorage.removeItem("cartnova_session_expired");
      this._redirectToLogin(redirectTo, expired ? "expired" : undefined);
      return false;
    }
    try {
      await this.verifySession();
      return true;
    } catch (error) {
      if (error.status === 401) {
        this.logout(false);
        this._redirectToLogin(redirectTo, "expired");
      } else if (typeof UI !== "undefined") {
        UI.toast("Unable to verify your session. Please try again.", "error");
      }
      return false;
    }
  },

  async requireRole(role) {
    if (!API.getToken()) {
      const expired = localStorage.getItem("cartnova_session_expired") === "1";
      localStorage.removeItem("cartnova_session_expired");
      this._redirectToLogin(role === "ADMIN" ? "../admin-login.html" : "../login.html", expired ? "expired" : undefined);
      return false;
    }
    try {
      const user = await this.verifySession();
      if (user.role !== role) {
        UI.toast(role === "ADMIN" ? "Admin access is required." : "You don't have permission to access this page.", "error");
        window.location.href = "../index.html";
        return false;
      }
      return true;
    } catch (error) {
      if (error.status === 401) {
        this.logout(false);
        this._redirectToLogin("../admin-login.html", "expired");
      } else {
        UI.toast("Unable to verify your session. Please try again.", "error");
      }
      return false;
    }
  },

  async updateAccount({ name, phone }) {
    const user = await API.requestLive("/auth/me", {
      method: "PATCH",
      body: JSON.stringify({ fullName: name.trim(), phone: phone.trim() })
    });
    this._persistUser(user);
    return this.getCurrentUser();
  },

  updateProfile(updates) {
    const current = this.getCurrentUser();
    if (!current) throw new Error("Please log in first.");
    const updated = {
      ...current,
      ...updates,
      address: {
        ...(current.address || {}),
        ...(updates.address || {})
      }
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  async changePassword(currentPassword, newPassword) {
    await API.requestLive("/auth/password", {
      method: "POST",
      body: JSON.stringify({ currentPassword, newPassword })
    });
  },

  logout(redirect = true) {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.USERS_KEY);
    localStorage.removeItem("cartnova_session_expired");
    API.setToken(null);
    if (redirect) {
      const home = window.location.pathname.includes("/admin/") ? "../index.html" : "index.html";
      window.location.href = home;
    }
  },

  sanitize(user) {
    const { password, passwordHash, ...safe } = user;
    return safe;
  },

  _persistSession(response) {
    if (!response.token || !Number.isFinite(response.expiresInMs) || response.expiresInMs <= 0) {
      throw new Error("Unable to start a secure session.");
    }
    API.setToken(response.token, response.expiresInMs);
    this._persistUser(response.user);
  },

  _persistUser(user) {
    const previous = this.getCurrentUser();
    const safe = this.sanitize(user);
    const normalized = {
      ...safe,
      name: safe.name || safe.fullName || "",
      role: safe.role,
      address: safe.address || (previous && previous.id === safe.id ? previous.address : {})
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(normalized));
  },

  _redirectToLogin(redirectTo, reason) {
    const path = window.location.pathname.includes("/admin/") ? "../" : "";
    const target = new URLSearchParams();
    const currentPage = window.location.pathname.split("/").pop();
    if (currentPage && currentPage !== "login.html") target.set("next", currentPage);
    if (reason) target.set("reason", reason);
    const query = target.toString();
    window.location.href = `${redirectTo || `${path}login.html`}${query ? `?${query}` : ""}`;
  }
};

Auth.clearLegacyCredentials();
