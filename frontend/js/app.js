/**
 * Shared UI helpers: navbar, footer, toasts, loading, confirmation.
 */
const UI = {
  escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  },

  toast(message, type = "info") {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 220);
    }, 2800);
  },

  showLoading(show = true) {
    let overlay = document.querySelector(".loading-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "loading-overlay";
      overlay.innerHTML = '<div class="spinner" aria-label="Loading"></div>';
      document.body.appendChild(overlay);
    }
    overlay.classList.toggle("show", show);
  },

  confirm({ title, message, confirmText = "Confirm", danger = false }) {
    return new Promise((resolve) => {
      let backdrop = document.querySelector(".modal-backdrop");
      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.className = "modal-backdrop";
        document.body.appendChild(backdrop);
      }

      backdrop.innerHTML = `
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${title}</h3>
          <p>${message}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="cancel">Cancel</button>
            <button class="btn ${danger ? "btn-danger" : "btn-primary"}" data-action="confirm">${confirmText}</button>
          </div>
        </div>
      `;
      backdrop.classList.add("show");

      const cleanup = (result) => {
        backdrop.classList.remove("show");
        resolve(result);
      };

      backdrop.querySelector('[data-action="cancel"]').onclick = () => cleanup(false);
      backdrop.querySelector('[data-action="confirm"]').onclick = () => cleanup(true);
      backdrop.onclick = (e) => {
        if (e.target === backdrop) cleanup(false);
      };
    });
  },

  updateCartBadge() {
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      const count = Cart.getCount();
      el.textContent = count;
      el.style.display = count > 0 ? "grid" : "none";
      el.classList.remove("badge-pop");
      requestAnimationFrame(() => el.classList.add("badge-pop"));
    });
  },

  getBasePath() {
    const inAdmin = window.location.pathname.includes("/admin/");
    return inAdmin ? "../" : "";
  },

  renderNavbar(active = "") {
    const base = this.getBasePath();
    const user = Auth.getCurrentUser();
    const authLink = user
      ? `<a href="${base}profile.html" class="${active === "profile" ? "active" : ""}">${user.name.split(" ")[0]}</a>`
      : `<a href="${base}login.html" class="${active === "login" ? "active" : ""}">Login</a>`;

    const adminLink = user && user.role === "ADMIN"
      ? `<a href="${base}admin/dashboard.html">Admin</a>`
      : "";

    return `
      <header class="navbar">
        <div class="container nav-inner">
          <a class="logo" href="${base}index.html">
            <span class="logo-mark">CN</span>
            <span>CartNova</span>
          </a>
          <nav class="nav-links" id="navLinks">
            <a href="${base}index.html" class="${active === "home" ? "active" : ""}">Home</a>
            <a href="${base}products.html" class="${active === "products" ? "active" : ""}">Products</a>
            <a href="${base}index.html#categories" class="${active === "categories" ? "active" : ""}">Categories</a>
            ${adminLink}
            ${authLink}
          </nav>
          <form class="nav-search" action="${base}products.html" method="get">
            <span class="nav-search-icon">⌕</span>
            <input type="search" name="q" placeholder="Search products..." aria-label="Search products" />
          </form>
          <div class="nav-actions">
            <a class="icon-btn" href="${base}products.html?wishlist=1" title="Wishlist" aria-label="Wishlist">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z"/></svg>
            </a>
            <a class="icon-btn" href="${base}cart.html" title="Cart" aria-label="Cart">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
              <span class="badge-count" data-cart-count>0</span>
            </a>
            <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>
    `;
  },

  renderFooter() {
    const base = this.getBasePath();
    const year = new Date().getFullYear();
    return `
      <footer class="footer">
        <div class="container">
          <div class="footer-brand">
            <a class="logo" href="${base}index.html">
              <span class="logo-mark">CN</span>
              <span>CartNova</span>
            </a>
            <p>Shop Smart. Live Better. A modern shopping experience built for speed, trust, and everyday value.</p>
            <div class="socials">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">ig</a>
              <a href="#" aria-label="Twitter">x</a>
              <a href="#" aria-label="YouTube">yt</a>
            </div>
          </div>
          <div class="footer-grid">
            <details class="footer-accordion" open>
              <summary>Shop</summary>
              <div class="footer-links">
                <a href="${base}products.html">Shop Products</a>
                <a href="${base}index.html#categories">Browse Categories</a>
                <a href="${base}products.html?wishlist=1">Wishlist</a>
              </div>
            </details>
            <details class="footer-accordion" open>
              <summary>Help</summary>
              <div class="footer-links">
                <a href="${base}orders.html">Track Orders</a>
                <a href="#">Help Center</a>
                <a href="#">Returns</a>
                <a href="#">Shipping Info</a>
              </div>
            </details>
            <details class="footer-accordion" open>
              <summary>Company</summary>
              <div class="footer-links">
                <a href="${base}index.html">Our Story</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Use</a>
              </div>
            </details>
            <details class="footer-accordion" open>
              <summary>Contact</summary>
              <div class="footer-links">
                <a href="mailto:ayush.25SCSE1180617@galgotiasuniversity.ac.in">ayush.25SCSE1180617@galgotiasuniversity.ac.in</a>
                <span>Secure checkout</span>
              </div>
            </details>
          </div>
          <div class="footer-bottom">
            <span>© ${year} CartNova. All rights reserved.</span>
            <span>Secure checkout · Easy returns · Free delivery over ₹999</span>
          </div>
        </div>
      </footer>
    `;
  },

  mountChrome({ active = "", includeFooter = true } = {}) {
    const navMount = document.querySelector("[data-navbar]");
    const footerMount = document.querySelector("[data-footer]");
    if (navMount) navMount.outerHTML = this.renderNavbar(active);
    if (includeFooter && footerMount) footerMount.outerHTML = this.renderFooter();

    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (toggle && links) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.addEventListener("click", () => {
        const isOpen = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
    }
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      let previousScrollY = window.scrollY;
      let scrollDirection = 0;
      let directionDistance = 0;
      const directionThreshold = 12;

      const updateScrollState = () => {
        const currentScrollY = Math.max(0, window.scrollY);
        navbar.classList.toggle("scrolled", currentScrollY > 8);

        if (currentScrollY <= 8) {
          navbar.classList.remove("nav-hidden");
          previousScrollY = currentScrollY;
          scrollDirection = 0;
          directionDistance = 0;
          return;
        }

        const hasVisibleFocus = navbar.contains(document.activeElement) &&
          document.activeElement.matches(":focus-visible");
        if (links?.classList.contains("open") || hasVisibleFocus) {
          navbar.classList.remove("nav-hidden");
          previousScrollY = currentScrollY;
          scrollDirection = 0;
          directionDistance = 0;
          return;
        }

        const delta = currentScrollY - previousScrollY;
        previousScrollY = currentScrollY;
        if (delta === 0) return;

        const nextDirection = Math.sign(delta);
        if (nextDirection !== scrollDirection) {
          scrollDirection = nextDirection;
          directionDistance = 0;
        }

        directionDistance += Math.abs(delta);
        if (directionDistance >= directionThreshold) {
          navbar.classList.toggle("nav-hidden", scrollDirection > 0);
          directionDistance = 0;
        }
      };

      updateScrollState();
      navbar.addEventListener("focusin", (event) => {
        if (event.target.matches(":focus-visible")) {
          navbar.classList.remove("nav-hidden");
          scrollDirection = 0;
          directionDistance = 0;
        }
      });
      window.addEventListener("scroll", updateScrollState, { passive: true });
    }
    const footerAccordions = document.querySelectorAll(".footer-accordion");
    if (footerAccordions.length) {
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      footerAccordions.forEach((accordion) => {
        accordion.open = desktop;
      });
    }
    this.updateCartBadge();
    this.initCompareInteractions();
    this.renderCompareTray();
  },

  productCard(product, { compact = false } = {}) {
    const category = getCategoryById(product.categoryId);
    const finalPrice = getFinalPrice(product);
    const wished = Cart.isInWishlist(product.id);
    const name = this.escapeHTML(product.name);
    const brand = this.escapeHTML(product.brand || "CartNova");
    const description = this.escapeHTML(product.description || "");
    const compareIds = Compare.getIds();
    const compared = compareIds.includes(Number(product.id));

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media">
          <a href="product-details.html?id=${product.id}">
            <img src="${this.escapeHTML(product.image)}" alt="${name}" loading="lazy" />
          </a>
          ${product.discount ? `<span class="discount-badge">-${product.discount}%</span>` : ""}
          <button class="wishlist-btn ${wished ? "active" : ""}" data-wishlist="${product.id}" aria-label="${wished ? "Remove from" : "Add to"} wishlist" aria-pressed="${wished}">
            ${wished ? "♥" : "♡"}
          </button>
          <button class="compare-btn ${compared ? "active" : ""}" data-compare="${product.id}" aria-label="${compared ? "Remove from" : "Add to"} comparison" aria-pressed="${compared}">⇄</button>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-brand">${brand}</span>
            <span class="product-category">${this.escapeHTML(category ? category.name : "General")}</span>
          </div>
          <a class="product-name" href="product-details.html?id=${product.id}" title="${name}">${name}</a>
          <div class="product-rating" aria-label="${product.rating.toFixed(1)} out of 5 stars">★ ${product.rating.toFixed(1)} <span>(${product.reviewCount ?? Math.floor(product.rating * 17)})</span></div>
          <div class="price-row">
            <span class="price-current">${formatINR(finalPrice)}</span>
            ${product.discount ? `<span class="price-original">${formatINR(product.price)}</span>` : ""}
          </div>
          ${compact ? "" : `
            <div class="product-actions">
              <button class="btn btn-primary btn-sm" data-add-cart="${product.id}" ${product.stock < 1 ? "disabled" : ""}>${product.stock < 1 ? "Out of stock" : "Add to Cart"}</button>
            </div>
          `}
        </div>
      </article>
    `;
  },

  bindProductActions(root = document) {
    root.querySelectorAll("[data-add-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        try {
          Cart.addItem(btn.dataset.addCart, 1);
          btn.classList.add("is-added");
          setTimeout(() => btn.classList.remove("is-added"), 260);
          this.toast("Product added to cart", "success");
        } catch (err) {
          this.toast(err.message, "error");
        }
      });
    });

    root.querySelectorAll("[data-wishlist]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const added = Cart.toggleWishlist(btn.dataset.wishlist);
        btn.classList.toggle("active", added);
        btn.setAttribute("aria-pressed", String(added));
        btn.textContent = added ? "♥" : "♡";
        btn.classList.add("heart-pop");
        setTimeout(() => btn.classList.remove("heart-pop"), 300);
        this.toast(added ? "Added to wishlist" : "Removed from wishlist", "success");
      });
    });
  },

  initCompareInteractions() {
    if (this.compareInteractionsReady) return;
    this.compareInteractionsReady = true;
    document.addEventListener("click", (event) => {
      const compareButton = event.target.closest("[data-compare]");
      if (compareButton) {
        try {
          const added = Compare.toggle(compareButton.dataset.compare);
          this.syncCompareButtons();
          this.renderCompareTray();
          this.toast(added ? "Added to comparison" : "Removed from comparison", "success");
        } catch (error) {
          this.toast(error.message, "error");
        }
        return;
      }

      const removeButton = event.target.closest("[data-compare-remove]");
      if (removeButton) {
        Compare.remove(removeButton.dataset.compareRemove);
        this.syncCompareButtons();
        this.renderCompareTray();
        return;
      }

      if (event.target.closest("[data-compare-clear]")) {
        Compare.clear();
        this.syncCompareButtons();
        this.renderCompareTray();
        return;
      }

      if (event.target.closest("[data-compare-open]")) this.openCompareDialog();
      if (event.target.closest("[data-compare-close]") || event.target.classList.contains("compare-modal")) {
        this.closeCompareDialog();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") this.closeCompareDialog();
    });
  },

  syncCompareButtons() {
    const ids = Compare.getIds();
    document.querySelectorAll("[data-compare]").forEach((button) => {
      const compared = ids.includes(Number(button.dataset.compare));
      button.classList.toggle("active", compared);
      button.setAttribute("aria-pressed", String(compared));
      button.setAttribute("aria-label", `${compared ? "Remove from" : "Add to"} comparison`);
    });
  },

  renderCompareTray() {
    let tray = document.querySelector(".compare-tray");
    if (!tray) {
      tray = document.createElement("aside");
      tray.className = "compare-tray";
      tray.setAttribute("aria-label", "Product comparison");
      document.body.appendChild(tray);
    }

    const products = Compare.getIds().map((id) => getProductById(id)).filter(Boolean);
    tray.hidden = products.length === 0;
    if (!products.length) {
      tray.innerHTML = "";
      return;
    }

    tray.innerHTML = `
      <div class="compare-tray-inner">
        <div class="compare-tray-heading">
          <strong>Compare products <span>${products.length}/3</span></strong>
          <div class="compare-tray-actions">
            <button class="btn btn-primary btn-sm" data-compare-open ${products.length < 2 ? "disabled" : ""}>Compare</button>
            <button class="btn btn-text btn-sm" data-compare-clear>Clear all</button>
          </div>
        </div>
        <div class="compare-items">
          ${products.map((product) => `
            <div class="compare-item">
              <span>${this.escapeHTML(product.name)}</span>
              <button type="button" data-compare-remove="${product.id}" aria-label="Remove ${this.escapeHTML(product.name)} from comparison">×</button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  },

  openCompareDialog() {
    const products = Compare.getIds().map((id) => getProductById(id)).filter(Boolean);
    if (products.length < 2) return;

    const rows = [
      ["Brand", (product) => product.brand || "—"],
      ["Category", (product) => getCategoryById(product.categoryId)?.name || "—"],
      ["Price", (product) => formatINR(getFinalPrice(product))],
      ["Rating", (product) => `${product.rating.toFixed(1)} / 5`],
      ["Availability", (product) => product.availability || `${product.stock} in stock`],
      ["Description", (product) => product.description || "—"]
    ];
    const modal = document.createElement("div");
    modal.className = "compare-modal";
    modal.innerHTML = `
      <section class="compare-dialog" role="dialog" aria-modal="true" aria-labelledby="compareTitle">
        <div class="compare-dialog-header">
          <h2 id="compareTitle">Compare products</h2>
          <button class="icon-btn" data-compare-close aria-label="Close comparison">×</button>
        </div>
        <div class="compare-table">
          <div class="compare-row compare-products-row"><strong></strong>
            ${products.map((product) => `<strong>${this.escapeHTML(product.name)}</strong>`).join("")}
          </div>
          ${rows.map(([label, value]) => `
            <div class="compare-row"><strong>${label}</strong>
              ${products.map((product) => `<span>${this.escapeHTML(value(product))}</span>`).join("")}
            </div>
          `).join("")}
        </div>
      </section>
    `;
    document.body.appendChild(modal);
    document.body.classList.add("compare-open");
    requestAnimationFrame(() => {
      modal.classList.add("show");
      modal.querySelector("[data-compare-close]").focus();
    });
  },

  closeCompareDialog() {
    const modal = document.querySelector(".compare-modal");
    if (!modal) return;
    modal.classList.remove("show");
    document.body.classList.remove("compare-open");
    setTimeout(() => modal.remove(), 180);
  },

};

document.addEventListener("DOMContentLoaded", () => {
  // Sync admin catalog edits into the storefront session
  const overrides = localStorage.getItem("cartnova_admin_products");
  if (overrides) {
    try {
      const savedProducts = JSON.parse(overrides);
      if (Array.isArray(savedProducts)) {
        const seeds = new Map(CartNovaData.products.map((product) => [product.id, product]));
        savedProducts.forEach((product) => {
          if (seeds.has(product.id)) seeds.set(product.id, { ...seeds.get(product.id), ...product });
          else if (product.id > 70) seeds.set(product.id, product);
        });
        CartNovaData.products = [...seeds.values()];
      }
    } catch (_) {
      /* keep seed data */
    }
  }
  document.addEventListener("load", (event) => {
    if (event.target instanceof HTMLImageElement) event.target.classList.add("image-loaded");
  }, true);
  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.classList.add("image-loaded");
    image.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23f1f5f9'/%3E%3Cpath d='M140 205h120v90H140z' fill='none' stroke='%2394a3b8' stroke-width='8'/%3E%3Ccircle cx='175' cy='235' r='11' fill='%2394a3b8'/%3E%3Cpath d='m145 280 38-36 25 22 17-15 32 29' fill='none' stroke='%2394a3b8' stroke-width='8'/%3E%3C/svg%3E";
  }, true);
});

(() => {
  const appScript = document.currentScript;
  if (!appScript?.src) return;

  const motionScript = document.createElement("script");
  motionScript.src = new URL("./motion.js", appScript.src).href;
  motionScript.async = false;
  motionScript.addEventListener("error", () => {
    console.error("CartNova motion enhancement could not load; standard navigation remains enabled.");
  }, { once: true });
  document.head.appendChild(motionScript);
})();
