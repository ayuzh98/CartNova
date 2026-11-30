/**
 * Profile page: edit details, change password, order history shortcut.
 */
const ProfilePage = {
  async init() {
    if (!await Auth.requireAuth()) return;
    this.render();
    this.bindTabs();
  },

  bindTabs() {
    document.querySelectorAll("[data-profile-tab]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const tab = link.dataset.profileTab;
        document.querySelectorAll("[data-profile-tab]").forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
        document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
          panel.classList.toggle("hidden", panel.dataset.tabPanel !== tab);
        });
      });
    });
  },

  render() {
    const user = Auth.getCurrentUser();
    const root = document.getElementById("profileRoot");
    if (!root || !user) return;

    const orders = JSON.parse(localStorage.getItem(Auth.getOrdersStorageKey(user)) || "[]");

    root.innerHTML = `
      <div class="profile-layout">
        <aside class="panel profile-nav">
          <a href="#" class="active" data-profile-tab="details">Profile Details</a>
          <a href="#" data-profile-tab="password">Change Password</a>
          <a href="#" data-profile-tab="orders">Order History</a>
          <a href="#" id="logoutBtn">Logout</a>
        </aside>
        <div>
          <section class="panel" data-tab-panel="details">
            <h2>Profile Details</h2>
            <form id="profileForm">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">Full Name</label>
                  <input id="name" maxlength="120" value="${UI.escapeHTML(user.name || "")}" required />
                  <div class="form-error">Name is required</div>
                </div>
                <div class="form-group">
                  <label for="email">Email</label>
                  <input id="email" type="email" value="${UI.escapeHTML(user.email || "")}" disabled />
                </div>
              </div>
              <div class="form-group">
                <label for="phone">Phone</label>
                <input id="phone" type="tel" inputmode="numeric" maxlength="15" value="${UI.escapeHTML(user.phone || "")}" required />
                <div class="form-error">Enter a phone number with 10–15 digits.</div>
              </div>
              <div class="form-group">
                <label for="street">Street</label>
                <input id="street" value="${UI.escapeHTML(user.address?.street || "")}" />
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="city">City</label>
                  <input id="city" value="${UI.escapeHTML(user.address?.city || "")}" />
                </div>
                <div class="form-group">
                  <label for="state">State</label>
                  <input id="state" value="${UI.escapeHTML(user.address?.state || "")}" />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="postalCode">Postal Code</label>
                  <input id="postalCode" value="${UI.escapeHTML(user.address?.postalCode || "")}" />
                </div>
                <div class="form-group">
                  <label for="country">Country</label>
                  <input id="country" value="${UI.escapeHTML(user.address?.country || "India")}" />
                </div>
              </div>
              <button class="btn btn-primary" type="submit">Save Changes</button>
            </form>
          </section>

          <section class="panel hidden" data-tab-panel="password">
            <h2>Change Password</h2>
            <form id="passwordForm">
              <div class="form-group">
                <label for="currentPassword">Current Password</label>
                <input id="currentPassword" type="password" required />
                <div class="form-error">Required</div>
              </div>
              <div class="form-group">
                <label for="newPassword">New Password</label>
                <div class="password-input-wrap">
                  <input id="newPassword" type="password" minlength="8" maxlength="72" autocomplete="new-password" required />
                  <button class="password-toggle" type="button" data-password-toggle="newPassword" aria-label="Show password" aria-pressed="false">Show</button>
                </div>
                <div class="form-error">Password must be 8–72 characters.</div>
              </div>
              <div class="form-group">
                <label for="confirmPassword">Confirm New Password</label>
                <div class="password-input-wrap">
                  <input id="confirmPassword" type="password" minlength="8" maxlength="72" autocomplete="new-password" required />
                  <button class="password-toggle" type="button" data-password-toggle="confirmPassword" aria-label="Show password" aria-pressed="false">Show</button>
                </div>
                <div class="form-error">Passwords must match</div>
              </div>
              <button class="btn btn-primary" type="submit">Update Password</button>
            </form>
          </section>

          <section class="panel hidden" data-tab-panel="orders">
            <h2>Order History</h2>
            ${
              orders.length
                ? `<p style="color:var(--muted);margin-bottom:1rem">You have ${orders.length} order(s).</p>
                   <a class="btn btn-outline" href="orders.html">View All Orders</a>`
                : `<div class="empty-state"><p>No orders yet.</p><a class="btn btn-primary" href="products.html">Shop Now</a></div>`
            }
          </section>
        </div>
      </div>
    `;

    document.getElementById("logoutBtn").onclick = async (e) => {
      e.preventDefault();
      const ok = await UI.confirm({
        title: "Logout?",
        message: "You will need to sign in again to access your cart and orders.",
        confirmText: "Logout"
      });
      if (ok) Auth.logout(true);
    };

    document.getElementById("profileForm").onsubmit = async (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const nameGroup = document.getElementById("name").closest(".form-group");
      const phoneGroup = document.getElementById("phone").closest(".form-group");
      nameGroup.classList.toggle("invalid", !name);
      phoneGroup.classList.toggle("invalid", !/^[0-9]{10,15}$/.test(phone));
      if (!name || !/^[0-9]{10,15}$/.test(phone)) return;

      try {
        await Auth.updateAccount({ name, phone });
        Auth.updateProfile({
          phone,
          address: {
            street: document.getElementById("street").value.trim(),
            city: document.getElementById("city").value.trim(),
            state: document.getElementById("state").value.trim(),
            postalCode: document.getElementById("postalCode").value.trim(),
            country: document.getElementById("country").value.trim()
          }
        });
        UI.toast("Profile updated", "success");
        UI.mountChrome({ active: "profile" });
      } catch (err) {
        UI.toast(AuthPages.requestErrorMessage(err, "profile"), "error");
      }
    };

    document.getElementById("passwordForm").onsubmit = async (e) => {
      e.preventDefault();
      const currentPassword = document.getElementById("currentPassword").value;
      const newPassword = document.getElementById("newPassword").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      const confirmGroup = document.getElementById("confirmPassword").closest(".form-group");

      if (newPassword.length < 8 || newPassword.length > 72) {
        document.getElementById("newPassword").closest(".form-group").classList.add("invalid");
        return;
      }
      document.getElementById("newPassword").closest(".form-group").classList.remove("invalid");
      if (newPassword !== confirmPassword) {
        confirmGroup.classList.add("invalid");
        return;
      }
      confirmGroup.classList.remove("invalid");

      try {
        await Auth.changePassword(currentPassword, newPassword);
        e.target.reset();
        UI.toast("Password updated", "success");
      } catch (err) {
        UI.toast(AuthPages.requestErrorMessage(err, "password"), "error");
      }
    };
  }
};

const AuthPages = {
  initLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    this.bindPasswordToggles(form);
    const expired = new URLSearchParams(window.location.search).get("reason") === "expired"
      || localStorage.getItem("cartnova_session_expired") === "1";
    localStorage.removeItem("cartnova_session_expired");
    if (expired) {
      this.showMessage(form, "Your session has expired. Please sign in again.");
    }
    if (Auth.isLoggedIn()) {
      Auth.verifySession().then((user) => {
        const role = form.dataset.authRole || "CUSTOMER";
        if (user.role === role) window.location.href = this.destination(user, role);
      }).catch((error) => {
        if (error.status === 401) Auth.logout(false);
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      this.clearFormErrors(form);
      const emailInput = form.querySelector("#email");
      const passwordInput = form.querySelector("#password");
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const role = form.dataset.authRole || "CUSTOMER";
      let valid = true;
      if (!email) {
        this.setFieldError(form, "email", "Please enter your email address.");
        valid = false;
      } else if (role !== "ADMIN" && !this.isValidEmail(email)) {
        this.setFieldError(form, "email", "Enter a valid email address.");
        valid = false;
      }
      if (!password) {
        this.setFieldError(form, "password", "Please enter your password.");
        valid = false;
      }
      if (!valid) return;

      const button = form.querySelector('[type="submit"]');
      this.setBusy(button, true, "Signing in...");
      try {
        const user = await Auth.login(email, password, role);
        UI.toast("Signed in successfully.", "success");
        window.location.href = this.destination(user, role);
      } catch (error) {
        if (error.code === "ROLE_MISMATCH") {
          this.showMessage(form, role === "ADMIN"
            ? "Admin access is required. Please use an authorized administrator account."
            : "This account does not have customer access. Use the correct sign-in portal.");
        } else if (error.status === 401) {
          this.setFieldError(form, "password", "Invalid email or password.");
        } else {
          this.showMessage(form, this.requestErrorMessage(error, "login"));
        }
      } finally {
        this.setBusy(button, false);
      }
    });
  },

  initRegister() {
    const form = document.getElementById("registerForm");
    if (!form) return;
    if (Auth.isLoggedIn()) {
      Auth.verifySession().then(() => {
        window.location.href = "index.html";
      }).catch((error) => {
        if (error.status === 401) Auth.logout(false);
      });
    }
    this.bindPasswordToggles(form);
    this.bindPasswordStrength(form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      this.clearFormErrors(form);
      const values = {
        name: form.querySelector("#name").value.trim(),
        email: form.querySelector("#email").value.trim(),
        phone: form.querySelector("#phone").value.trim(),
        password: form.querySelector("#password").value,
        confirmPassword: form.querySelector("#confirmPassword").value,
        termsAccepted: form.querySelector("#termsAccepted").checked
      };
      let valid = true;
      if (!values.name) {
        this.setFieldError(form, "name", "Please enter your full name.");
        valid = false;
      } else if (values.name.length > 120) {
        this.setFieldError(form, "name", "Your name must be 120 characters or fewer.");
        valid = false;
      }
      if (!values.email) {
        this.setFieldError(form, "email", "Please enter your email address.");
        valid = false;
      } else if (!this.isValidEmail(values.email) || values.email.length > 180) {
        this.setFieldError(form, "email", "Enter a valid email address.");
        valid = false;
      }
      if (!/^[0-9]{10,15}$/.test(values.phone)) {
        this.setFieldError(form, "phone", "Enter a phone number with 10–15 digits.");
        valid = false;
      }
      if (values.password.length < 8 || values.password.length > 72) {
        this.setFieldError(form, "password", "Password must be 8–72 characters.");
        valid = false;
      }
      if (values.confirmPassword !== values.password) {
        this.setFieldError(form, "confirmPassword", "Passwords do not match.");
        valid = false;
      }
      if (!values.termsAccepted) {
        this.setFieldError(form, "termsAccepted", "Please accept the terms and conditions.");
        valid = false;
      }
      if (!valid) return;

      const button = form.querySelector('[type="submit"]');
      this.setBusy(button, true, "Creating account...");
      try {
        await Auth.register(values);
        UI.toast("Your customer account is ready.", "success");
        window.location.href = "index.html";
      } catch (error) {
        if (error.status === 409) {
          this.setFieldError(form, "email", "An account with this email already exists.");
        } else {
          this.showMessage(form, this.requestErrorMessage(error, "register"));
        }
      } finally {
        this.setBusy(button, false);
      }
    });
  },

  bindPasswordToggles(form) {
    form.querySelectorAll("[data-password-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const input = form.querySelector(`#${button.dataset.passwordToggle}`);
        const visible = input.type === "password";
        input.type = visible ? "text" : "password";
        button.textContent = visible ? "Hide" : "Show";
        button.setAttribute("aria-label", visible ? "Hide password" : "Show password");
        button.setAttribute("aria-pressed", String(visible));
      });
    });
  },

  bindPasswordStrength(form) {
    const input = form.querySelector("#password");
    const fill = form.querySelector("[data-strength-fill]");
    const label = form.querySelector("[data-strength-label]");
    if (!input || !fill || !label) return;
    const update = () => {
      const password = input.value;
      const variation = [/[a-z]/.test(password), /[A-Z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)]
        .filter(Boolean).length;
      const score = password.length < 8 ? 0 : password.length >= 12 && variation >= 3 ? 3 : password.length >= 8 && variation >= 2 ? 2 : 1;
      fill.style.width = `${score * 33.333}%`;
      fill.dataset.strength = ["", "weak", "fair", "strong"][score];
      label.textContent = !password ? "Password strength" : score === 0 ? "Too short" : ["", "Weak", "Fair", "Strong"][score];
    };
    input.addEventListener("input", update);
    update();
  },

  clearFormErrors(form) {
    form.querySelectorAll(".form-group.invalid").forEach((group) => group.classList.remove("invalid"));
    form.querySelectorAll("[aria-invalid='true']").forEach((input) => input.removeAttribute("aria-invalid"));
    form.querySelectorAll(".form-error").forEach((message) => { message.textContent = ""; });
    this.showMessage(form, "");
  },

  setFieldError(form, field, message) {
    const input = form.querySelector(`#${field}`);
    const group = input?.closest(".form-group");
    const error = form.querySelector(`#${field}Error`) || group?.querySelector(".form-error");
    if (!input || !group || !error) return;
    group.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
  },

  showMessage(form, message) {
    const box = form.querySelector("[data-auth-message]");
    if (!box) {
      if (message) UI.toast(message, "error");
      return;
    }
    box.textContent = message;
    box.hidden = !message;
  },

  setBusy(button, busy, loadingText) {
    if (!button) return;
    if (busy) {
      button.dataset.originalText = button.textContent;
      button.textContent = loadingText;
      button.classList.add("is-loading");
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
    } else {
      button.textContent = button.dataset.originalText || button.textContent;
      button.classList.remove("is-loading");
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  destination(user, expectedRole) {
    if (user.role === "ADMIN") return "admin/dashboard.html";
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next") || "";
    if (expectedRole === "CUSTOMER" && next) {
      try {
        const destination = new URL(next, window.location.href);
        const appPath = new URL(".", window.location.href).pathname;
        const localPath = destination.origin === window.location.origin
          && destination.pathname.startsWith(appPath);
        const relativePath = destination.pathname.slice(appPath.length);
        const authPages = ["login.html", "register.html", "admin-login.html"];
        if (localPath && relativePath && !relativePath.startsWith("admin/")
            && !authPages.includes(relativePath) && !authPages.includes(relativePath.split("/")[0])) {
          return `${relativePath}${destination.search}${destination.hash}`;
        }
      } catch (_) {
        return "index.html";
      }
    }
    return "index.html";
  },

  requestErrorMessage(error, context) {
    if (!error.status) return "Unable to connect. Please check your internet connection.";
    if (context === "password" && error.status === 400) return "Current password is incorrect.";
    if (context === "register" && error.status === 409) return "An account with this email already exists.";
    if (error.status === 401) return "Invalid email or password.";
    if (error.status === 403) return "Your account does not have the required permissions.";
    if (error.status === 400) return "Please check the information you entered and try again.";
    return "Something went wrong. Please try again.";
  }
};
