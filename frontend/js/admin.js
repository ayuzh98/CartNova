/**
 * Admin dashboard UI. Account and order data are loaded from the secured API.
 */
const Admin = {
  async initShell(active = "dashboard") {
    if (!await Auth.requireRole("ADMIN")) return false;

    const sidebar = document.querySelector("[data-admin-sidebar]");
    if (sidebar) {
      sidebar.innerHTML = `
        <a class="logo" href="../index.html">
          <span class="logo-mark">CN</span>
          <span>CartNova</span>
        </a>
        <nav class="admin-nav">
          <a href="dashboard.html" class="${active === "dashboard" ? "active" : ""}">Dashboard</a>
          <a href="products.html" class="${active === "products" ? "active" : ""}">Products</a>
          <a href="orders.html" class="${active === "orders" ? "active" : ""}">Orders</a>
          <a href="users.html" class="${active === "users" ? "active" : ""}">Users</a>
          <a href="../index.html">View Store</a>
          <a href="#" id="adminLogout">Logout</a>
        </nav>
      `;
      document.getElementById("adminLogout").onclick = (e) => {
        e.preventDefault();
        Auth.logout(true);
      };
    }
    return true;
  },

  async initDashboard() {
    if (!await this.initShell("dashboard")) return;
    let stats;
    let catalog;
    try {
      [stats, catalog] = await Promise.all([
        API.requestLive("/admin/dashboard"),
        API.requestLive("/products?page=0&size=100")
      ]);
    } catch (error) {
      UI.toast(error.status === 0 ? "Unable to connect to CartNova." : "Unable to load admin dashboard.", "error");
      return;
    }
    const lowStock = catalog.content.filter((product) => product.stockQuantity < 10);

    document.getElementById("statUsers").textContent = stats.totalUsers;
    document.getElementById("statProducts").textContent = stats.totalProducts;
    document.getElementById("statOrders").textContent = stats.totalOrders;
    document.getElementById("statRevenue").textContent = formatINR(stats.totalRevenue);
    document.getElementById("statPending").textContent = stats.pendingOrders;
    document.getElementById("statLowStock").textContent = stats.lowStockProducts;

    const lowStockBody = document.getElementById("lowStockBody");
    if (lowStockBody) {
      lowStockBody.innerHTML = lowStock
        .slice(0, 8)
        .map(
          (p) => `
          <tr>
            <td><img class="thumb" src="${UI.escapeHTML(p.imageUrl || "")}" alt="" /></td>
            <td>${UI.escapeHTML(p.name)}</td>
            <td>${p.stockQuantity}</td>
            <td>${formatINR(p.effectivePrice)}</td>
          </tr>`
        )
        .join("");
    }
  },

  async initProducts() {
    if (!await this.initShell("products")) return;
    const body = document.getElementById("adminProductsBody");
    if (!body) return;

    // Admin can soft-edit product list in localStorage overlay
    const overrides = JSON.parse(localStorage.getItem("cartnova_admin_products") || "null");
    const products = overrides || CartNovaData.products;

    const render = () => {
      const list = JSON.parse(localStorage.getItem("cartnova_admin_products") || "null") || CartNovaData.products;
      body.innerHTML = list
        .map(
          (p) => `
          <tr>
            <td><img class="thumb" src="${p.image}" alt="" /></td>
            <td>${p.name}</td>
            <td>${getCategoryById(p.categoryId)?.name || "-"}</td>
            <td>${formatINR(getFinalPrice(p))}</td>
            <td>${p.stock}</td>
            <td>
              <div class="admin-actions">
                <button class="btn btn-ghost btn-sm" data-edit="${p.id}">Edit Stock</button>
                <button class="btn btn-ghost btn-sm" data-delete="${p.id}">Delete</button>
              </div>
            </td>
          </tr>`
        )
        .join("");

      body.querySelectorAll("[data-edit]").forEach((btn) => {
        btn.onclick = () => {
          const id = Number(btn.dataset.edit);
          const current = list.find((p) => p.id === id);
          const stock = prompt("Update stock quantity:", current.stock);
          if (stock === null) return;
          const next = list.map((p) => (p.id === id ? { ...p, stock: Number(stock) } : p));
          localStorage.setItem("cartnova_admin_products", JSON.stringify(next));
          // Also sync into in-memory sample data for this session
          const idx = CartNovaData.products.findIndex((p) => p.id === id);
          if (idx >= 0) CartNovaData.products[idx].stock = Number(stock);
          UI.toast("Product updated", "success");
          render();
        };
      });

      body.querySelectorAll("[data-delete]").forEach((btn) => {
        btn.onclick = async () => {
          const ok = await UI.confirm({
            title: "Delete product?",
            message: "This removes the product from the Phase 1 demo catalog.",
            confirmText: "Delete",
            danger: true
          });
          if (!ok) return;
          const id = Number(btn.dataset.delete);
          const next = list.filter((p) => p.id !== id);
          localStorage.setItem("cartnova_admin_products", JSON.stringify(next));
          CartNovaData.products = CartNovaData.products.filter((p) => p.id !== id);
          UI.toast("Product deleted", "success");
          render();
        };
      });
    };

    if (!overrides) {
      localStorage.setItem("cartnova_admin_products", JSON.stringify(products));
    }
    render();

    document.getElementById("addProductBtn")?.addEventListener("click", () => {
      const name = prompt("Product name:");
      if (!name) return;
      const price = Number(prompt("Price (INR):", "999") || 0);
      const list = JSON.parse(localStorage.getItem("cartnova_admin_products") || "[]");
      const product = {
        id: Date.now(),
        name,
        categoryId: 1,
        price,
        discount: 10,
        rating: 4.2,
        stock: 25,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        description: "Admin-created product for CartNova demo.",
        featured: false,
        trending: false,
        createdAt: new Date().toISOString().slice(0, 10)
      };
      list.unshift(product);
      CartNovaData.products.unshift(product);
      localStorage.setItem("cartnova_admin_products", JSON.stringify(list));
      UI.toast("Product created", "success");
      render();
    });
  },

  async initOrders() {
    if (!await this.initShell("orders")) return;
    const body = document.getElementById("adminOrdersBody");
    if (!body) return;

    const statuses = ["PLACED", "CONFIRMED", "PACKED", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"];

    const render = async () => {
      let orders;
      try {
        orders = await API.requestLive("/admin/orders");
      } catch (error) {
        UI.toast(error.status === 0 ? "Unable to connect to CartNova." : "Unable to load orders.", "error");
        return;
      }
      if (!orders.length) {
        body.innerHTML = `<tr><td colspan="6">No orders yet.</td></tr>`;
        return;
      }

      body.innerHTML = orders
        .map(
          (o) => `
          <tr>
            <td>${UI.escapeHTML(o.publicId)}</td>
            <td>${UI.escapeHTML(o.customerName)}<br/><small style="color:var(--muted)">${UI.escapeHTML(o.customerEmail)}</small></td>
            <td>${formatINR(o.totalAmount)}</td>
            <td>${UI.escapeHTML(o.paymentStatus)}</td>
            <td>
              <select data-status-order="${o.id}" data-current-status="${o.orderStatus}">
                ${statuses.map((s) => `<option value="${s}" ${s === o.orderStatus ? "selected" : ""}>${s}</option>`).join("")}
              </select>
            </td>
            <td>${new Date(o.createdAt).toLocaleDateString()}</td>
          </tr>`
        )
        .join("");

      body.querySelectorAll("[data-status-order]").forEach((select) => {
        select.onchange = async () => {
          const orderId = select.dataset.statusOrder;
          const previousStatus = select.dataset.currentStatus;
          select.disabled = true;
          try {
            await API.requestLive(`/admin/orders/${orderId}/status`, {
              method: "PATCH",
              body: JSON.stringify({ status: select.value })
            });
            UI.toast("Order status updated", "success");
            await render();
          } catch (error) {
            select.value = previousStatus;
            UI.toast(error.status === 0 ? "Unable to connect to CartNova." : "Unable to update order status.", "error");
            select.disabled = false;
          }
        };
      });
    };

    await render();
  },

  async initUsers() {
    if (!await this.initShell("users")) return;
    const body = document.getElementById("adminUsersBody");
    if (!body) return;

    let users;
    try {
      users = await API.requestLive("/admin/users");
    } catch (error) {
      UI.toast(error.status === 0 ? "Unable to connect to CartNova." : "Unable to load users.", "error");
      return;
    }
    body.innerHTML = users
      .map(
        (u) => `
        <tr>
          <td>${UI.escapeHTML(u.fullName)}</td>
          <td>${UI.escapeHTML(u.email)}</td>
          <td>${UI.escapeHTML(u.phone || "-")}</td>
          <td><span class="status-pill">${UI.escapeHTML(u.role)}</span></td>
          <td>${u.enabled ? "Active" : "Inactive"}</td>
        </tr>`
      )
      .join("");
  }
};
