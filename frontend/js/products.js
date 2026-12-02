/**
 * Homepage sections using sample catalog data.
 */
const HomePage = {
  init() {
    const categoryGrid = document.getElementById("categoryGrid");
    const featuredGrid = document.getElementById("featuredGrid");
    const trendingGrid = document.getElementById("trendingGrid");
    const reviewsGrid = document.getElementById("reviewsGrid");

    document.querySelectorAll('a[href^="products.html?category="]').forEach((link) => {
      const currentCategory = Number(new URL(link.href, window.location.href).searchParams.get("category"));
      if (currentCategory === 3) link.href = "products.html?category=6";
      if (currentCategory === 5) link.href = "products.html?category=102";
    });

    const heroActions = document.querySelector(".hero-actions");
    const heroDescription = document.querySelector(".hero-content > p");
    if (heroDescription) {
      heroDescription.textContent = "Discover curated smartphones, laptops, audio, wearables, fashion, home, accessories, and gaming — with secure checkout and everyday value.";
    }
    if (heroActions && !document.querySelector(".hero-search")) {
      const heroSearch = document.createElement("form");
      heroSearch.className = "hero-search";
      heroSearch.action = "products.html";
      heroSearch.method = "get";
      heroSearch.innerHTML = `
        <label class="sr-only" for="heroSearchInput">Search products</label>
        <input id="heroSearchInput" type="search" name="q" placeholder="What are you looking for?" required />
        <button class="btn btn-primary" type="submit">Search</button>
      `;
      const relatedSection = document.createElement("section");
      relatedSection.className = "hero-related";
      relatedSection.hidden = true;
      relatedSection.setAttribute("aria-label", "Explore related products");
      relatedSection.innerHTML = `
        <h2>Explore Related Products</h2>
        <p class="hero-related-status" role="status" aria-live="polite"></p>
        <div class="hero-related-grid"></div>
      `;
      heroSearch.addEventListener("input", () => {
        this.renderHeroRelatedProducts(heroSearch.querySelector("input").value, relatedSection);
      });
      const trustChips = document.createElement("div");
      trustChips.className = "hero-trust";
      trustChips.setAttribute("aria-label", "Shopping benefits");
      trustChips.innerHTML = "<span>Free delivery over ₹999</span><span>Easy returns</span><span>Secure checkout</span>";
      heroActions.insertAdjacentElement("afterend", heroSearch);
      heroSearch.insertAdjacentElement("afterend", relatedSection);
      relatedSection.insertAdjacentElement("afterend", trustChips);
    }

    if (categoryGrid) {
      categoryGrid.innerHTML = CartNovaData.categories
        .map((c) => `
          <a class="category-card" href="products.html?category=${c.id}">
            <div class="category-icon">${c.icon}</div>
            <h3>${c.name}</h3>
            <p>${c.description}</p>
          </a>`)
        .join("");
    }

    if (featuredGrid) {
      const featured = CartNovaData.products.filter((p) => p.featured).slice(0, 8);
      featuredGrid.innerHTML = featured.map((p) => UI.productCard(p)).join("");
      UI.bindProductActions(featuredGrid);
    }

    if (trendingGrid) {
      const trending = CartNovaData.products.filter((p) => p.trending).slice(0, 8);
      trendingGrid.innerHTML = trending.map((p) => UI.productCard(p)).join("");
      UI.bindProductActions(trendingGrid);
    }

    if (reviewsGrid) {
      reviewsGrid.innerHTML = CartNovaData.testimonials
        .map(
          (t) => `
          <article class="review-card">
            <div class="stars">${"★".repeat(t.rating)}${"☆".repeat(5 - t.rating)}</div>
            <p>"${t.text}"</p>
            <div class="reviewer">
              <div class="avatar">${t.name.charAt(0)}</div>
              <strong>${t.name}</strong>
            </div>
          </article>`
        )
        .join("");
    }

    const newsletterForm = document.getElementById("newsletterForm");
    newsletterForm?.setAttribute("novalidate", "");
    newsletterForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("newsletterEmail");
      let message = newsletterForm.querySelector(".newsletter-message");
      if (!message) {
        message = document.createElement("p");
        message.className = "newsletter-message";
        message.id = "newsletterMessage";
        message.setAttribute("role", "status");
        message.setAttribute("aria-live", "polite");
        newsletterForm.appendChild(message);
      }
      email.setAttribute("aria-describedby", message.id);
      if (!email.value.trim() || !email.checkValidity()) {
        message.className = "newsletter-message error";
        message.textContent = "Enter a valid email address to subscribe.";
        email.focus();
        UI.toast("Please enter your email", "error");
        return;
      }
      email.value = "";
      message.className = "newsletter-message success";
      message.textContent = "Thanks for subscribing. Watch your inbox for CartNova updates.";
      UI.toast("Subscribed to CartNova updates", "success");
    });
  },

  renderHeroRelatedProducts(query, section) {
    const terms = query.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter((term) => term.length > 1);
    const grid = section.querySelector(".hero-related-grid");
    const status = section.querySelector(".hero-related-status");
    if (!terms.length) {
      section.hidden = true;
      grid.innerHTML = "";
      status.textContent = "";
      return;
    }

    const scoredProducts = CartNovaData.products.map((product) => {
      const category = getCategoryById(product.categoryId);
      const fields = {
        name: (product.name || "").toLowerCase(),
        brand: (product.brand || "").toLowerCase(),
        category: (category?.name || "").toLowerCase(),
        tags: (product.tags || []).join(" ").toLowerCase(),
        description: (product.description || "").toLowerCase()
      };
      let score = 0;
      terms.forEach((term) => {
        if (fields.name.includes(term)) score += 6;
        if (fields.brand.includes(term)) score += 4;
        if (fields.category.includes(term)) score += 3;
        if (fields.tags.includes(term)) score += 3;
        if (fields.description.includes(term)) score += 1;
      });
      if (fields.name.includes(terms.join(" "))) score += 8;
      return { product, category, score };
    });

    const categoryScores = new Map();
    scoredProducts.forEach(({ product, score }) => {
      if (score > 0) {
        categoryScores.set(product.categoryId, Math.max(categoryScores.get(product.categoryId) || 0, score));
      }
    });
    const strongestCategoryScore = Math.max(0, ...categoryScores.values());
    const relatedCategoryIds = new Set(
      [...categoryScores]
        .filter(([, score]) => score >= strongestCategoryScore * 0.75)
        .map(([categoryId]) => categoryId)
    );
    const exactNameMatches = new Set(
      scoredProducts
        .filter(({ product }) => product.name.toLowerCase().includes(terms.join(" ")))
        .map(({ product }) => product.id)
    );
    const complementaryTypes = {
      mouse: ["keyboard", "desk mat", "headset", "controller"],
      keyboard: ["mouse", "desk mat", "headset", "controller"],
      laptop: ["mouse", "keyboard", "desk stand", "bag"]
    };
    const preferredTypes = [...new Set(terms.flatMap((term) => complementaryTypes[term] || []))];
    const typePreference = (product) => {
      const index = preferredTypes.findIndex((type) => product.name.toLowerCase().includes(type));
      return index < 0 ? 0 : (preferredTypes.length - index) * 5;
    };
    const candidates = scoredProducts
      .filter(({ product, score }) =>
        !exactNameMatches.has(product.id) && (score > 0 || relatedCategoryIds.has(product.categoryId))
      )
      .sort((a, b) => {
        const scoreA = a.score + (relatedCategoryIds.has(a.product.categoryId) ? 4 : 0) + a.product.rating * 0.1 + typePreference(a.product);
        const scoreB = b.score + (relatedCategoryIds.has(b.product.categoryId) ? 4 : 0) + b.product.rating * 0.1 + typePreference(b.product);
        return scoreB - scoreA;
      });
    const relatedProducts = [];
    const seenProductTypes = new Set();
    candidates.forEach((item) => {
      const brand = (item.product.brand || "").toLowerCase();
      let name = item.product.name.toLowerCase();
      if (brand && name.startsWith(`${brand} `)) name = name.slice(brand.length).trim();
      name = name.replace(/\s+\d+$/, "");
      if (seenProductTypes.has(name) || relatedProducts.length >= 3) return;
      seenProductTypes.add(name);
      relatedProducts.push(item);
    });

    section.hidden = false;
    status.textContent = relatedProducts.length
      ? `${relatedProducts.length} related product${relatedProducts.length === 1 ? "" : "s"}`
      : "No related products found. Try another search.";
    grid.innerHTML = relatedProducts.map(({ product, category }) => `
      <a class="hero-related-card" href="product-details.html?id=${product.id}">
        <img src="${UI.escapeHTML(product.image)}" alt="" width="56" height="66" loading="lazy" />
        <span class="hero-related-card-info">
          <strong>${UI.escapeHTML(product.name)}</strong>
          <small>${UI.escapeHTML(category?.name || "General")}</small>
          <span>${formatINR(getFinalPrice(product))}</span>
        </span>
      </a>
    `).join("");
  }
};

/**
 * Product listing, filtering, sorting, pagination.
 */
const ProductsPage = {
  state: {
    q: "",
    categoryId: null,
    minPrice: 0,
    maxPrice: Infinity,
    minRating: 0,
    brand: "",
    sort: "newest",
    page: 1,
    pageSize: 8,
    wishlistOnly: false
  },

  init() {
    this.state.page = 1;
    const params = new URLSearchParams(window.location.search);
    this.state.q = params.get("q") || "";
    this.state.categoryId = params.get("category") ? Number(params.get("category")) : null;
    this.state.wishlistOnly = params.get("wishlist") === "1";
    this.state.brand = params.get("brand") || "";
    this.state.sort = params.get("sort") || "newest";

    const searchInput = document.querySelector('input[name="q"]');
    if (searchInput && this.state.q) searchInput.value = this.state.q;

    this.renderFilters();
    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect && !sortSelect.querySelector('option[value="popularity"]')) {
      const option = document.createElement("option");
      option.value = "popularity";
      option.textContent = "Popularity";
      sortSelect.appendChild(option);
    }
    this.bindControls();
    this.render();
  },

  bindControls() {
    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
      sortSelect.value = this.state.sort;
      sortSelect.addEventListener("change", () => {
        this.state.sort = sortSelect.value;
        this.state.page = 1;
        this.render();
      });
    }

    document.getElementById("brandFilter")?.addEventListener("change", (event) => {
      this.state.brand = event.target.value;
      this.state.page = 1;
      this.render();
    });

    document.getElementById("applyFilters")?.addEventListener("click", () => {
      const minPrice = Number(document.getElementById("minPrice").value || 0);
      const maxPrice = Number(document.getElementById("maxPrice").value || Infinity);
      const rating = Number(document.querySelector('input[name="rating"]:checked')?.value || 0);
      const category = document.querySelector('input[name="category"]:checked')?.value;

      this.state.minPrice = minPrice;
      this.state.maxPrice = maxPrice || Infinity;
      this.state.minRating = rating;
      this.state.categoryId = category ? Number(category) : null;
      this.state.page = 1;
      this.render();
    });

    document.getElementById("clearFilters")?.addEventListener("click", () => {
      this.state = {
        ...this.state,
        q: "",
        categoryId: null,
        minPrice: 0,
        maxPrice: Infinity,
        minRating: 0,
        brand: "",
        sort: "newest",
        page: 1,
        wishlistOnly: false
      };
      this.resetFilterInputs();
      this.renderFilters();
      this.render();
    });
  },

  resetFilterInputs() {
    const searchInput = document.querySelector('input[name="q"]');
    const minPrice = document.getElementById("minPrice");
    const maxPrice = document.getElementById("maxPrice");
    const sortSelect = document.getElementById("sortSelect");
    if (searchInput) searchInput.value = "";
    if (minPrice) minPrice.value = "";
    if (maxPrice) maxPrice.value = "";
    if (sortSelect) sortSelect.value = "newest";
    const anyRating = document.querySelector('input[name="rating"][value="0"]');
    if (anyRating) anyRating.checked = true;
  },

  renderFilters() {
    const categoryBox = document.getElementById("categoryFilters");
    if (!categoryBox) return;

    categoryBox.innerHTML = `
      <label><input type="radio" name="category" value="" ${!this.state.categoryId ? "checked" : ""} /> All</label>
      ${CartNovaData.categories
        .map(
          (c) => `
          <label>
            <input type="radio" name="category" value="${c.id}" ${this.state.categoryId === c.id ? "checked" : ""} />
            ${c.name}
          </label>`
        )
        .join("")}
    `;

    let brandGroup = document.getElementById("brandFilterGroup");
    if (!brandGroup) {
      brandGroup = document.createElement("div");
      brandGroup.className = "filter-group";
      brandGroup.id = "brandFilterGroup";
      brandGroup.innerHTML = '<label for="brandFilter"><strong>Brand</strong></label>';
      const select = document.createElement("select");
      select.id = "brandFilter";
      select.setAttribute("aria-label", "Filter by brand");
      brandGroup.appendChild(select);
      categoryBox.closest(".filter-group")?.insertAdjacentElement("afterend", brandGroup);
    }
    const brandSelect = brandGroup.querySelector("#brandFilter");
    const brands = [...new Set(CartNovaData.products.map((product) => product.brand).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b));
    brandSelect.innerHTML = '<option value="">All brands</option>';
    brands.forEach((brand) => {
      const option = document.createElement("option");
      option.value = brand;
      option.textContent = brand;
      brandSelect.appendChild(option);
    });
    brandSelect.value = this.state.brand;
  },

  getFiltered() {
    let items = [...CartNovaData.products];

    if (this.state.wishlistOnly) {
      const ids = Cart.getWishlist();
      items = [...CartNovaData.products, ...CartNovaData.legacyProducts]
        .filter((product) => ids.includes(product.id));
    } else if (this.state.categoryId && CartNovaData.legacyCategories.some((category) => category.id === this.state.categoryId)) {
      items = CartNovaData.legacyProducts.filter((product) => product.categoryId === this.state.categoryId);
    }

    if (this.state.q) {
      const q = this.state.q.toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q) ||
          (p.brand || "").toLowerCase().includes(q) ||
          (p.tags || []).some((tag) => tag.toLowerCase().includes(q)) ||
          (getCategoryById(p.categoryId)?.name || "").toLowerCase().includes(q)
      );
    }

    if (this.state.categoryId) {
      items = items.filter((p) => p.categoryId === this.state.categoryId);
    }

    if (this.state.brand) {
      items = items.filter((product) => product.brand === this.state.brand);
    }

    items = items.filter((p) => {
      const price = getFinalPrice(p);
      return price >= this.state.minPrice && price <= this.state.maxPrice && p.rating >= this.state.minRating;
    });

    switch (this.state.sort) {
      case "price-asc":
        items.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
        break;
      case "price-desc":
        items.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
        break;
      case "rating":
        items.sort((a, b) => b.rating - a.rating);
        break;
      case "popularity":
        items.sort((a, b) => (b.popularity || (b.reviewCount || 0) * b.rating) - (a.popularity || (a.reviewCount || 0) * a.rating));
        break;
      default:
        items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return items;
  },

  render() {
    const grid = document.getElementById("productGrid");
    const countEl = document.getElementById("productCount");
    const pagination = document.getElementById("pagination");
    const title = document.getElementById("productsTitle");
    if (!grid) return;

    if (title) {
      title.textContent = this.state.wishlistOnly ? "My Wishlist" : "All Products";
    }

    const filtered = this.getFiltered();
    const totalPages = Math.max(1, Math.ceil(filtered.length / this.state.pageSize));
    if (this.state.page > totalPages) this.state.page = totalPages;

    const start = (this.state.page - 1) * this.state.pageSize;
    const pageItems = filtered.slice(start, start + this.state.pageSize);

    if (countEl) {
      countEl.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"} found`;
    }

    if (!pageItems.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon">${this.state.wishlistOnly ? "♡" : "⌕"}</div>
          <h2>${this.state.wishlistOnly ? "Your wishlist is empty" : "No products found"}</h2>
          <p>Try adjusting your filters or explore all categories.</p>
          <button class="btn btn-primary" type="button" data-clear-empty>Clear filters</button>
        </div>`;
      if (pagination) pagination.innerHTML = "";
      grid.querySelector("[data-clear-empty]")?.addEventListener("click", () => {
        this.state.q = "";
        this.state.categoryId = null;
        this.state.brand = "";
        this.state.minPrice = 0;
        this.state.maxPrice = Infinity;
        this.state.minRating = 0;
        this.state.sort = "newest";
        this.state.wishlistOnly = false;
        this.state.page = 1;
        this.resetFilterInputs();
        this.renderFilters();
        this.render();
      });
      return;
    }

    grid.innerHTML = pageItems.map((p) => UI.productCard(p)).join("");
    UI.bindProductActions(grid);

    if (pagination) {
      const visiblePageCount = Math.min(3, totalPages);
      const firstVisiblePage = Math.min(
        Math.max(1, this.state.page - 1),
        Math.max(1, totalPages - visiblePageCount + 1)
      );
      const visiblePages = Array.from(
        { length: visiblePageCount },
        (_, index) => firstVisiblePage + index
      );
      const showEllipsis = visiblePages[visiblePages.length - 1] < totalPages;

      pagination.innerHTML = [
        ...visiblePages.map((page) => `
          <button
            class="${page === this.state.page ? "active" : ""}"
            data-page="${page}"
            ${page === this.state.page ? 'aria-current="page"' : ""}
          >${page}</button>`),
        showEllipsis ? '<span class="pagination-ellipsis" aria-hidden="true">...</span>' : "",
        `<button
          class="pagination-next"
          data-page="${this.state.page + 1}"
          aria-label="Next page"
          title="Next page"
          ${this.state.page >= totalPages ? "disabled" : ""}
        >&gt;</button>`
      ].join("");

      pagination.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetPage = Number(btn.dataset.page);
          if (!Number.isInteger(targetPage) || targetPage < 1 || targetPage > totalPages) return;
          this.state.page = targetPage;
          this.render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }
  }
};

const ProductDetailsPage = {
  init() {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));
    const product = getProductById(id);
    const root = document.getElementById("productDetails");

    if (!root) return;

    if (!product) {
      root.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">!</div>
          <h2>Product not found</h2>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <a class="btn btn-primary" href="products.html">Back to Products</a>
        </div>`;
      return;
    }

    const category = getCategoryById(product.categoryId);
    const finalPrice = getFinalPrice(product);
    const reviews = CartNovaData.reviews.filter((r) => r.productId === product.id);
    const related = CartNovaData.products
      .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
      .slice(0, 4);

    root.innerHTML = `
      <div class="details-layout">
        <div class="details-image">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="details-info">
          <div class="product-brand">${UI.escapeHTML(product.brand || "CartNova")}</div>
          <div class="product-category">${UI.escapeHTML(category?.name || "General")}</div>
          <h1>${UI.escapeHTML(product.name)}</h1>
          <div class="product-rating">★ ${product.rating.toFixed(1)} <span>· ${product.reviewCount || reviews.length} reviews</span></div>
          <div class="price-row" style="margin:1rem 0">
            <span class="price-current">${formatINR(finalPrice)}</span>
            ${product.discount ? `<span class="price-original">${formatINR(product.price)}</span>` : ""}
            ${product.discount ? `<span class="discount-badge" style="position:static">-${product.discount}%</span>` : ""}
          </div>
          <p style="color:var(--muted);margin-bottom:1rem">${UI.escapeHTML(product.description)}</p>
          <p class="${product.stock < 10 ? "stock-low" : "stock-ok"}">
            ${product.stock < 10 ? `Only ${product.stock} left in stock` : `${product.stock} in stock`}
          </p>
          <div style="margin-top:1rem">
            <label for="qty"><strong>Quantity</strong></label>
            <div class="qty-control" style="margin-top:0.5rem">
              <button type="button" id="qtyMinus">−</button>
              <span id="qtyValue">1</span>
              <button type="button" id="qtyPlus">+</button>
            </div>
          </div>
          <div class="details-actions">
            <button class="btn btn-primary" id="addToCartBtn">Add to Cart</button>
            <button class="btn btn-secondary" id="buyNowBtn">Buy Now</button>
            <button class="btn btn-outline" id="wishlistBtn">${Cart.isInWishlist(product.id) ? "♥ Wishlisted" : "♡ Wishlist"}</button>
          </div>
          <ul class="details-meta">
            <li><span>Category</span><strong>${category?.name || "-"}</strong></li>
            <li><span>SKU</span><strong>CN-${String(product.id).padStart(4, "0")}</strong></li>
            <li><span>Delivery</span><strong>2–5 business days</strong></li>
            <li><span>Returns</span><strong>7-day easy returns</strong></li>
          </ul>
        </div>
      </div>

      <section class="section">
        <h2 class="section-title">Customer Reviews</h2>
        <div class="reviews-list" id="reviewsList">
          ${
            reviews.length
              ? reviews
                  .map(
                    (r) => `
                <article class="review-card">
                  <div class="stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
                  <p>${r.comment}</p>
                  <div class="reviewer">
                    <div class="avatar">${r.user.charAt(0)}</div>
                    <div>
                      <strong>${r.user}</strong>
                      <div style="color:var(--muted);font-size:0.85rem">${r.createdAt}</div>
                    </div>
                  </div>
                </article>`
                  )
                  .join("")
              : `<div class="empty-state"><p>No reviews yet. Be the first to review this product.</p></div>`
          }
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Related Products</h2>
        <div class="product-grid" id="relatedGrid">
          ${related.map((p) => UI.productCard(p)).join("")}
        </div>
      </section>
    `;

    let qty = 1;
    const qtyValue = document.getElementById("qtyValue");
    document.getElementById("qtyMinus").onclick = () => {
      qty = Math.max(1, qty - 1);
      qtyValue.textContent = qty;
    };
    document.getElementById("qtyPlus").onclick = () => {
      qty = Math.min(product.stock, qty + 1);
      qtyValue.textContent = qty;
    };

    document.getElementById("addToCartBtn").onclick = () => {
      try {
        Cart.addItem(product.id, qty);
        UI.toast("Product added to cart", "success");
      } catch (err) {
        UI.toast(err.message, "error");
      }
    };

    document.getElementById("buyNowBtn").onclick = () => {
      try {
        Cart.addItem(product.id, qty);
        window.location.href = "checkout.html";
      } catch (err) {
        UI.toast(err.message, "error");
      }
    };

    document.getElementById("wishlistBtn").onclick = (e) => {
      const added = Cart.toggleWishlist(product.id);
      e.target.textContent = added ? "♥ Wishlisted" : "♡ Wishlist";
      UI.toast(added ? "Added to wishlist" : "Removed from wishlist", "success");
    };

    UI.bindProductActions(document.getElementById("relatedGrid"));
  }
};
