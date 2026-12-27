/**
 * Vitabiotics® Sri Lanka — Main App Interactions
 * Handles header, mobile drawer, global search, catalog filtering,
 * comparison matrix tabs, quick-view modal, FAQ accordions, and WhatsApp enquiry.
 */

(function () {
  "use strict";

  const PRODUCTS = window.VITABIOTICS_PRODUCTS || [];
  const RANGES = window.VITABIOTICS_RANGES || [];
  const COMPARE_SCHEMA = window.VITABIOTICS_COMPARE_SCHEMA || {};
  const FAQS = window.VITABIOTICS_FAQS || [];
  const AGENT = window.VITABIOTICS_AGENT || {};

  function getRangeMeta(rangeId) {
    return RANGES.find((r) => r.id === rangeId) || { accent: "#0d4596", accentSoft: "#edf3fb", name: rangeId };
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatBoldMarkdown(str) {
    return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  /* ---------- Shared Header Scroll, Drawer & Search Modal ---------- */
  function initShell() {
    const header = document.getElementById("siteHeader");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Mobile drawer
    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuBtn");
    const closeBtns = document.querySelectorAll("[data-close-drawer]");
    if (drawer && openBtn) {
      const toggle = (show) => {
        drawer.classList.toggle("open", show);
        document.body.style.overflow = show ? "hidden" : "";
        openBtn.setAttribute("aria-expanded", String(show));
      };
      openBtn.addEventListener("click", () => toggle(true));
      closeBtns.forEach((b) => b.addEventListener("click", () => toggle(false)));
      drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    }

    // Global Search modal
    const searchModal = document.getElementById("searchModal");
    const searchInput = document.getElementById("globalSearchInput");
    const searchResults = document.getElementById("globalSearchResults");
    const searchTriggers = document.querySelectorAll("[data-open-search]");
    const searchClosers = document.querySelectorAll("[data-close-search]");

    function renderSearchResults(query) {
      if (!searchResults) return;
      const q = (query || "").trim().toLowerCase();
      const matched = PRODUCTS.filter((p) => {
        if (!q) return true;
        const hay = [
          p.name,
          p.fullTitle,
          p.rangeLabel,
          p.categoryTag,
          p.tagline,
          p.ingredients,
          p.nutrition.map((n) => n.nutrient).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });

      if (!matched.length) {
        searchResults.innerHTML = `<div class="search-empty">No products found for "<strong>${escapeHtml(query)}</strong>". Try searching for <em>Perfectil</em>, <em>Wellwoman</em>, <em>Wellman</em>, <em>Biotin</em>, <em>Collagen</em>, or <em>Vitamin D</em>.</div>`;
        return;
      }

      searchResults.innerHTML = matched
        .map(
          (p) => `
        <a class="search-result-item" href="product.html?id=${encodeURIComponent(p.id)}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.fullTitle)}" loading="lazy" />
          <div class="search-result-meta">
            <h4>${escapeHtml(p.fullTitle)}</h4>
            <p>${escapeHtml(p.rangeLabel)} &bull; ${escapeHtml(p.packSize)} &bull; ${escapeHtml(p.dosageShort)} &bull; ${escapeHtml(p.nutrientCount)}</p>
          </div>
        </a>`
        )
        .join("");
    }

    if (searchModal) {
      const openSearch = () => {
        searchModal.classList.add("open");
        document.body.style.overflow = "hidden";
        renderSearchResults(searchInput ? searchInput.value : "");
        setTimeout(() => searchInput && searchInput.focus(), 60);
      };
      const closeSearch = () => {
        searchModal.classList.remove("open");
        document.body.style.overflow = "";
      };

      searchTriggers.forEach((btn) => btn.addEventListener("click", openSearch));
      searchClosers.forEach((btn) => btn.addEventListener("click", closeSearch));
      searchModal.addEventListener("click", (e) => {
        if (e.target === searchModal) closeSearch();
      });
      if (searchInput) {
        searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));
      }
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && searchModal.classList.contains("open")) closeSearch();
      });
    }
  }

  /* ---------- Homepage Renderers ---------- */
  function renderRanges() {
    const container = document.getElementById("rangesGrid");
    if (!container) return;

    container.innerHTML = RANGES.map(
      (r) => `
      <article class="range-card" style="--card-accent:${r.accent};--card-accent-soft:${r.accentSoft};">
        <div class="range-card-top"></div>
        <div class="range-card-body">
          <div class="range-card-head">
            <h3>${escapeHtml(r.name)}</h3>
            <span class="range-count">${r.count} Formulations</span>
          </div>
          <p class="range-tagline">${escapeHtml(r.tagline)}</p>
          <p class="range-desc">${escapeHtml(r.description)}</p>
          <div class="range-preview">
            <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.name)} range" loading="lazy" />
            <a href="#products" class="range-cta-link" data-filter-jump="${escapeHtml(r.id)}">
              Explore ${escapeHtml(r.name)}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </article>`
    ).join("");
  }

  let activeFilter = "all";
  let activeQuery = "";

  function renderProductsGrid() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    const q = activeQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchRange = activeFilter === "all" || p.range === activeFilter;
      if (!matchRange) return false;
      if (!q) return true;
      const hay = [
        p.name,
        p.fullTitle,
        p.rangeLabel,
        p.categoryTag,
        p.tagline,
        p.packSize,
        p.highlights.map((h) => h.label).join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    const countEl = document.getElementById("catalogCount");
    if (countEl) {
      countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} authorised products`;
    }

    if (!list.length) {
      grid.innerHTML = `<div class="empty-results"><strong>No matching products found.</strong><p>Clear your search or select "All Products" to view all 9 authorised formulations.</p></div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const range = getRangeMeta(p.range);
        const topStats = p.highlights
          .slice(0, 4)
          .map(
            (h) => `
          <div class="mini-stat">
            <strong>${escapeHtml(h.value)}</strong>
            <span>${escapeHtml(h.label)}</span>
          </div>`
          )
          .join("");

        return `
        <article class="product-card" style="--range-accent:${range.accent};--range-accent-soft:${range.accentSoft};">
          <div class="product-card-accent"></div>
          <div class="product-media">
            <div class="product-media-badges">
              <span class="product-badge-float">${escapeHtml(p.badge)}</span>
              <span class="product-nutrients-pill">${escapeHtml(p.nutrientCount)}</span>
            </div>
            <a href="product.html?id=${encodeURIComponent(p.id)}" aria-label="View ${escapeHtml(p.fullTitle)}">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.fullTitle)}" loading="lazy" />
            </a>
          </div>
          <div class="product-body">
            <span class="product-meta-line">${escapeHtml(p.rangeLabel)} &bull; ${escapeHtml(p.categoryTag)}</span>
            <h3><a href="product.html?id=${encodeURIComponent(p.id)}">${escapeHtml(p.name)}</a></h3>
            <p class="product-tagline">${escapeHtml(p.tagline)}</p>
            <div class="product-specs-row">
              <span class="spec-chip">${escapeHtml(p.packSize)}</span>
              <span class="spec-chip">${escapeHtml(p.dosageShort)}</span>
              <span class="spec-chip">${escapeHtml(p.supply)}</span>
            </div>
            <div class="product-highlights">${topStats}</div>
            <div class="product-actions">
              <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn-primary btn-sm">
                Full Product Details
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
              <button type="button" class="btn btn-outline btn-sm" data-quick-view="${escapeHtml(p.id)}">Quick View</button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function setRangeFilter(rangeId) {
    activeFilter = rangeId;
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === rangeId);
    });
    renderProductsGrid();
  }

  function initCatalogControls() {
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => setRangeFilter(pill.dataset.filter));
    });

    const input = document.getElementById("catalogSearchInput");
    if (input) {
      input.addEventListener("input", (e) => {
        activeQuery = e.target.value;
        renderProductsGrid();
      });
    }

    // Delegated click handler for range jump links & quick view buttons
    document.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-filter-jump]");
      if (jump) {
        const rangeId = jump.dataset.filterJump;
        setRangeFilter(rangeId);
        // Also switch compare tab if relevant
        if (COMPARE_SCHEMA[rangeId]) {
          renderComparisonTable(rangeId);
        }
      }

      const qvBtn = e.target.closest("[data-quick-view]");
      if (qvBtn) {
        openQuickView(qvBtn.dataset.quickView);
      }
    });

    // Respect ?range= query parameter on homepage
    const params = new URLSearchParams(window.location.search);
    const paramRange = params.get("range");
    if (paramRange && ["perfectil", "wellwoman", "wellman"].includes(paramRange)) {
      setRangeFilter(paramRange);
    }
  }

  /* ---------- Quick View Modal ---------- */
  function openQuickView(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    const modal = document.getElementById("quickViewModal");
    const content = document.getElementById("quickViewContent");
    if (!p || !modal || !content) return;

    const range = getRangeMeta(p.range);
    const waText = encodeURIComponent(`Hello SMM Halcyon, I would like to find the nearest available outlet or verify originality for ${p.fullTitle} (${p.packSize}).`);

    content.innerHTML = `
      <div class="qv-grid">
        <div class="qv-image">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.fullTitle)}" />
        </div>
        <div class="qv-details">
          <span class="product-meta-line" style="color:${range.accent};display:inline-block;margin-bottom:6px;">
            ${escapeHtml(p.rangeLabel)} &bull; ${escapeHtml(p.categoryTag)}
          </span>
          <h3>${escapeHtml(p.fullTitle)}</h3>
          <p class="qv-summary">${escapeHtml(p.summary)}</p>
          <div class="qv-specs">
            <div class="qv-spec"><span>Pack Size</span><strong>${escapeHtml(p.packSize)}</strong></div>
            <div class="qv-spec"><span>Daily Dosage</span><strong>${escapeHtml(p.dosageShort)}</strong></div>
            <div class="qv-spec"><span>Formulation</span><strong>${escapeHtml(p.nutrientCount)}</strong></div>
            <div class="qv-spec"><span>Format</span><strong>${escapeHtml(p.format)}</strong></div>
          </div>
          <div class="pdp-dietary-row" style="margin-bottom:16px;">
            ${p.dietary.slice(0, 4).map((d) => `<span class="diet-chip">&#10003; ${escapeHtml(d)}</span>`).join("")}
          </div>
          <p style="font-size:0.84rem;color:#5f6978;margin-bottom:18px;">
            <strong>Directions:</strong> ${escapeHtml(p.directions.dosage)} ${escapeHtml(p.directions.method)} ${escapeHtml(p.directions.timing)}
          </p>
          <p style="font-size:0.82rem;color:#7d1b2d;background:#fdf2f4;padding:10px 12px;border-radius:8px;margin-bottom:18px;">
            <strong>Allergen Advice:</strong> ${formatBoldMarkdown(p.allergens)}
          </p>
          <p style="font-size:0.82rem;color:#07255a;background:#eef3fa;padding:10px 12px;border-radius:8px;margin-bottom:16px;border-left:3px solid #0d4596;">
            <strong>Original Pack Check &amp; NMRA Notice:</strong> Available in pharmacies, chemists &amp; supermarkets islandwide (online sales discontinued per new NMRA laws). Always check seals on <strong>both sides</strong> and the <strong>Sinhala tag on the front</strong>.
          </p>
          <div class="qv-actions">
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn-primary btn-sm">View Full Nutritional Table</a>
            <a href="https://wa.me/${AGENT.whatsappNumber}?text=${waText}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Find Outlet / Verify on WhatsApp</a>
          </div>
        </div>
      </div>`;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function initQuickView() {
    const modal = document.getElementById("quickViewModal");
    if (!modal) return;
    const close = () => {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    };
    modal.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", close));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) close();
    });
  }

  /* ---------- Comparison Matrix ---------- */
  function renderComparisonTable(rangeId) {
    const wrap = document.getElementById("compareTableWrap");
    const schema = COMPARE_SCHEMA[rangeId];
    if (!wrap || !schema) return;

    document.querySelectorAll(".compare-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.compareRange === rangeId);
    });

    const prods = PRODUCTS.filter((p) => p.range === rangeId);
    const theadCols = prods
      .map(
        (p) => `
      <th class="prod-col">
        <a class="compare-col-head" href="product.html?id=${encodeURIComponent(p.id)}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          <strong>${escapeHtml(p.name)}</strong>
        </a>
      </th>`
      )
      .join("");

    const bodyRows = schema.rows
      .map(
        (row) => `
      <tr>
        <td>${escapeHtml(row.label)}</td>
        ${prods.map((p) => `<td>${escapeHtml(p.compare[row.key] || "—")}</td>`).join("")}
      </tr>`
      )
      .join("");

    const actionRow = `
      <tr>
        <td>Full Specification</td>
        ${prods
          .map(
            (p) =>
              `<td><a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn-outline btn-sm">View Details</a></td>`
          )
          .join("")}
      </tr>`;

    wrap.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Specification</th>
            ${theadCols}
          </tr>
        </thead>
        <tbody>
          ${bodyRows}
          ${actionRow}
        </tbody>
      </table>`;
  }

  function initComparisonTabs() {
    const tabs = document.querySelectorAll(".compare-tab");
    if (!tabs.length) return;
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderComparisonTable(tab.dataset.compareRange));
    });
    renderComparisonTable("perfectil");
  }

  /* ---------- FAQ Accordion ---------- */
  function renderFaqs() {
    const list = document.getElementById("faqList");
    if (!list) return;
    list.innerHTML = FAQS.map(
      (f, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${escapeHtml(f.q)}</span>
          <svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="faq-a">${escapeHtml(f.a)}</div>
      </div>`
    ).join("");
  }

  function initFaqAccordions() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-q");
      if (!btn) return;
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* ---------- Enquiry Form (WhatsApp Handoff) ---------- */
  function initEnquiryForm() {
    const form = document.getElementById("enquiryForm");
    if (!form) return;

    const feedback = document.getElementById("formFeedback");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#enqName").value.trim();
      const type = form.querySelector("#enqType").value;
      const product = form.querySelector("#enqProduct").value;
      const phone = form.querySelector("#enqPhone").value.trim();
      const message = form.querySelector("#enqMessage").value.trim();

      const text = [
        `Hello SMM Halcyon (Pvt) Ltd,`,
        `Name: ${name}`,
        `Enquiry Type: ${type}`,
        `Product of Interest: ${product}`,
        phone ? `Contact Number: ${phone}` : "",
        `Message: ${message}`
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${AGENT.whatsappNumber}?text=${encodeURIComponent(text)}`;
      if (feedback) {
        feedback.innerHTML = `Your enquiry is ready! <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">Click here to send via WhatsApp</a> if a new tab did not open automatically.`;
        feedback.classList.add("show");
      }
      window.open(waUrl, "_blank", "noopener");
      form.reset();
    });
  }

  /* ---------- Footer Year ---------- */
  function setYear() {
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initShell();
    renderRanges();
    renderProductsGrid();
    initCatalogControls();
    initQuickView();
    initComparisonTabs();
    renderFaqs();
    initFaqAccordions();
    initEnquiryForm();
    setYear();
  });
})();

