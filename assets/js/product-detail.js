/**
 * Vitabiotics® Sri Lanka — Dedicated Product Detail Page Renderer
 * Reads ?id=<slug> and renders full nutritional table, ingredients,
 * allergens, directions, precautions, FAQs & related products in the range.
 */

(function () {
  "use strict";

  const PRODUCTS = window.VITABIOTICS_PRODUCTS || [];
  const RANGES = window.VITABIOTICS_RANGES || [];
  const AGENT = window.VITABIOTICS_AGENT || {};

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatBold(str) {
    return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function parseNrvPercent(nrvStr) {
    const m = String(nrvStr || "").match(/(\d+(?:\.\d+)?)\s*%/);
    if (!m) return null;
    return Math.min(100, Math.max(4, parseFloat(m[1])));
  }

  function renderProductPage() {
    const root = document.getElementById("pdpRoot");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "perfectil-original-tablets";
    const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
    const range = RANGES.find((r) => r.id === product.range) || RANGES[0];
    const related = PRODUCTS.filter((p) => p.range === product.range && p.id !== product.id);

    // Update page metadata, canonical URL & OpenGraph tags
    const canonicalUrl = `https://perfectil.lk/product.html?id=${encodeURIComponent(product.id)}`;
    const imageUrl = `https://perfectil.lk/${product.image}`;
    const seoDesc = `${product.fullTitle}: ${product.tagline} Available in pharmacies & supermarkets islandwide. Check seals on both sides & Sinhala tag on front. Authorised agent: SMM Halcyon (Pvt) Ltd, Colombo 05.`;
    document.title = `${product.fullTitle} | Vitabiotics® Sri Lanka — SMM Halcyon`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", seoDesc);
    const canonical = document.getElementById("canonicalLink");
    if (canonical) canonical.setAttribute("href", canonicalUrl);
    const ogTitle = document.getElementById("ogTitle");
    if (ogTitle) ogTitle.setAttribute("content", `${product.fullTitle} | Vitabiotics® Sri Lanka`);
    const ogDesc = document.getElementById("ogDesc");
    if (ogDesc) ogDesc.setAttribute("content", seoDesc);
    const ogImage = document.getElementById("ogImage");
    if (ogImage) ogImage.setAttribute("content", imageUrl);

    // Inject structured Schema.org JSON-LD (Product + BreadcrumbList + FAQPage)
    const oldSchema = document.getElementById("dynamicProductSchema");
    if (oldSchema) oldSchema.remove();
    const schemaEl = document.createElement("script");
    schemaEl.type = "application/ld+json";
    schemaEl.id = "dynamicProductSchema";
    schemaEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Product",
          "name": product.fullTitle,
          "description": product.summary,
          "image": imageUrl,
          "url": canonicalUrl,
          "category": product.categoryTag,
          "brand": { "@type": "Brand", "name": "Vitabiotics" },
          "manufacturer": { "@type": "Organization", "name": "Vitabiotics Ltd", "url": "https://www.vitabiotics.com/" },
          "sameAs": product.sourceUrl,
          "additionalProperty": [
            { "@type": "PropertyValue", "name": "Pack Size", "value": product.packSize },
            { "@type": "PropertyValue", "name": "Daily Dosage", "value": product.dosageShort },
            { "@type": "PropertyValue", "name": "Nutrients", "value": product.nutrientCount },
            { "@type": "PropertyValue", "name": "Format", "value": product.format },
            { "@type": "PropertyValue", "name": "Local Agent (Sri Lanka)", "value": "SMM Halcyon (Pvt) Ltd, No 274 Thimbirigasyaya Road, Colombo 05" }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://perfectil.lk/" },
            { "@type": "ListItem", "position": 2, "name": range.name, "item": `https://perfectil.lk/?range=${encodeURIComponent(range.id)}#products` },
            { "@type": "ListItem", "position": 3, "name": product.fullTitle, "item": canonicalUrl }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": product.faqs.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        }
      ]
    });
    document.head.appendChild(schemaEl);

    // Update breadcrumb
    const bc = document.getElementById("pdpBreadcrumb");
    if (bc) {
      bc.innerHTML = `
        <a href="index.html">Home</a>
        <span>/</span>
        <a href="index.html?range=${encodeURIComponent(range.id)}#products">${escapeHtml(range.name)}</a>
        <span>/</span>
        <span class="current">${escapeHtml(product.fullTitle)}</span>`;
    }

    const waText = encodeURIComponent(
      `Hello SMM Halcyon (Pvt) Ltd, I would like help finding the nearest available outlet or verifying authenticity for ${product.fullTitle} (${product.packSize}).`
    );
    const waVerifyText = encodeURIComponent(
      `Hello SMM Halcyon (Pvt) Ltd, I want to verify if my ${product.fullTitle} pack is an original.`
    );

    const nutritionRows = product.nutrition
      .map((row) => {
        const pct = parseNrvPercent(row.nrv);
        const barHtml =
          pct !== null
            ? `<span class="nrv-bar-wrap"><span class="nrv-bar"><span style="width:${pct}%;background:${range.accent};"></span></span><span>${escapeHtml(row.nrv)}</span></span>`
            : `<span>${escapeHtml(row.nrv)}</span>`;

        return `
        <tr>
          <td>${escapeHtml(row.nutrient)}</td>
          <td>${escapeHtml(row.amount)}</td>
          <td>${barHtml}</td>
        </tr>`;
      })
      .join("");

    const relatedCards = related
      .map((rel) => {
        return `
        <article class="product-card" style="--range-accent:${range.accent};--range-accent-soft:${range.accentSoft};">
          <div class="product-card-accent"></div>
          <div class="product-media">
            <div class="product-media-badges">
              <span class="product-badge-float">${escapeHtml(rel.badge)}</span>
              <span class="product-nutrients-pill">${escapeHtml(rel.nutrientCount)}</span>
            </div>
            <a href="product.html?id=${encodeURIComponent(rel.id)}">
              <img src="${escapeHtml(rel.image)}" alt="${escapeHtml(rel.fullTitle)}" loading="lazy" />
            </a>
          </div>
          <div class="product-body">
            <span class="product-meta-line">${escapeHtml(rel.rangeLabel)} &bull; ${escapeHtml(rel.categoryTag)}</span>
            <h3><a href="product.html?id=${encodeURIComponent(rel.id)}">${escapeHtml(rel.name)}</a></h3>
            <p class="product-tagline">${escapeHtml(rel.tagline)}</p>
            <div class="product-specs-row">
              <span class="spec-chip">${escapeHtml(rel.packSize)}</span>
              <span class="spec-chip">${escapeHtml(rel.dosageShort)}</span>
            </div>
            <div class="product-actions single-action">
              <a href="product.html?id=${encodeURIComponent(rel.id)}" class="btn btn-primary btn-sm">
                View Full Product Details
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    root.innerHTML = `
      <section class="pdp-hero">
        <div class="container">
          <div class="pdp-grid" style="--range-accent:${range.accent};--range-accent-soft:${range.accentSoft};">
            <div class="pdp-gallery">
              <span class="pdp-gallery-badge">${escapeHtml(product.badge)}</span>
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.fullTitle)}" />
              <div class="pdp-gallery-caption">
                Official UK Packaging &bull; ${escapeHtml(product.packSize)} &bull; Distributed in Sri Lanka by ${escapeHtml(AGENT.company)}
              </div>
            </div>

            <div class="pdp-info">
              <div class="pdp-info-eyebrow">${escapeHtml(range.name)} &bull; ${escapeHtml(product.categoryTag)}</div>
              <h1>${escapeHtml(product.fullTitle)}</h1>
              <p class="pdp-tagline">${escapeHtml(product.tagline)}</p>
              <p class="pdp-summary">${escapeHtml(product.summary)}</p>

              <div class="pdp-spec-grid">
                <div class="pdp-spec-card"><span>Pack Size</span><strong>${escapeHtml(product.packSize)}</strong></div>
                <div class="pdp-spec-card"><span>Daily Dosage</span><strong>${escapeHtml(product.dosageShort)}</strong></div>
                <div class="pdp-spec-card"><span>Supply</span><strong>${escapeHtml(product.supply)}</strong></div>
                <div class="pdp-spec-card"><span>Nutrients</span><strong>${escapeHtml(product.nutrientCount)}</strong></div>
                <div class="pdp-spec-card"><span>Format</span><strong>${escapeHtml(product.format)}</strong></div>
                <div class="pdp-spec-card"><span>Range</span><strong>${escapeHtml(range.name)}</strong></div>
              </div>

              <div class="pdp-highlights-strip">
                ${product.highlights
                  .map(
                    (h) => `
                  <div class="pdp-highlight-box">
                    <strong>${escapeHtml(h.value)}</strong>
                    <span>${escapeHtml(h.label)}</span>
                    <small>${escapeHtml(h.note)}</small>
                  </div>`
                  )
                  .join("")}
              </div>

              <div class="pdp-dietary-row">
                ${product.dietary.map((d) => `<span class="diet-chip">&#10003; ${escapeHtml(d)}</span>`).join("")}
              </div>

              <div class="pdp-cta-row">
                <a href="https://wa.me/${AGENT.whatsappNumber}?text=${waText}" target="_blank" rel="noopener" class="btn btn-whatsapp">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.82 14.08c-.24.68-1.42 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.2-1.17-1.56-1.17-2.97s.74-2.1 1-2.39c.27-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.72-.84.91-1.13.2-.29.39-.24.65-.14.27.1 1.68.79 1.97.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z"/></svg>
                  Find Nearest Outlet
                </a>
                <a href="https://wa.me/${AGENT.whatsappNumber}?text=${waVerifyText}" target="_blank" rel="noopener" class="btn btn-outline">
                  Verify Original Pack
                </a>
                <button type="button" class="btn btn-outline" id="printSpecBtn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                  Print Spec Sheet
                </button>
                <a href="${escapeHtml(product.sourceUrl)}" target="_blank" rel="noopener" class="btn btn-outline">
                  Official UK Reference
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              </div>

              <div class="pdp-compliance-stack">
                <div class="pdp-authenticity-box">
                  <strong>&#10003; Always Check for the Originals</strong>
                  <p>Inspect intact <strong>security seals on both sides</strong> and the <strong>Sinhala tag on the front</strong> of the product. Confused whether it's original? Contact us via <a href="https://wa.me/${AGENT.whatsappNumber}?text=${waVerifyText}" target="_blank" rel="noopener">WhatsApp (${escapeHtml(AGENT.displayPhone)})</a>.</p>
                </div>
                <div class="pdp-agent-note">
                  <strong>NMRA Regulatory Notice &amp; Availability:</strong> Adhering to new NMRA laws, we have discontinued online purchasing methods. This full range is available in <strong>pharmacies, chemists &amp; supermarkets islandwide</strong>. Difficulty finding stock? Contact us on WhatsApp and our agents will help you locate the nearest available outlet. &bull; Local Agent: <strong>${escapeHtml(AGENT.company)}</strong>, ${escapeHtml(AGENT.fullAddress)}.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="pdp-tabs-wrap">
        <div class="container">
          <div class="pdp-tablist" role="tablist" aria-label="Product Information Sections">
            <button type="button" class="pdp-tab-btn active" role="tab" data-pdp-tab="nutrition">Nutritional Information</button>
            <button type="button" class="pdp-tab-btn" role="tab" data-pdp-tab="overview">Key Benefits</button>
            <button type="button" class="pdp-tab-btn" role="tab" data-pdp-tab="ingredients">Ingredients &amp; Allergens</button>
            <button type="button" class="pdp-tab-btn" role="tab" data-pdp-tab="directions">Directions &amp; Precautions</button>
            <button type="button" class="pdp-tab-btn" role="tab" data-pdp-tab="faqs">Product FAQs</button>
          </div>

          <div class="pdp-panel active" id="panel-nutrition" role="tabpanel">
            <h2>Full Nutritional Information</h2>
            <p style="color:#5f6978;font-size:0.92rem;margin-bottom:14px;">
              <strong>Serving basis:</strong> ${escapeHtml(product.nutritionServing)} &bull; % NRV = Nutrient Reference Value (UK/EU reference).
            </p>
            <div style="overflow-x:auto;">
              <table class="nutrition-table">
                <thead>
                  <tr>
                    <th>Micronutrient / Botanical</th>
                    <th>Average Amount</th>
                    <th>% NRV*</th>
                  </tr>
                </thead>
                <tbody>
                  ${nutritionRows}
                </tbody>
              </table>
            </div>
            <p class="table-footnote">
              *NRV = Nutrient Reference Value. &mdash; = NRV not established. mg = milligram, &micro;g = microgram, IU = International Units, NE = Niacin Equivalent, &alpha;-TE = Alpha-Tocopherol Equivalent. Always check the physical product carton for the latest batch-specific nutritional values.
            </p>
          </div>

          <div class="pdp-panel" id="panel-overview" role="tabpanel">
            <h2>Why Choose ${escapeHtml(product.name)}?</h2>
            <div class="benefits-grid">
              ${product.keyBenefits
                .map(
                  (b) => `
                <div class="benefit-card">
                  <h3>${escapeHtml(b.title)}</h3>
                  <p>${escapeHtml(b.text)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="pdp-panel" id="panel-ingredients" role="tabpanel">
            <h2>Complete Ingredients &amp; Dietary Profile</h2>
            <p style="font-size:0.94rem;color:#3d4654;line-height:1.75;margin-bottom:18px;">
              ${formatBold(product.ingredients)}
            </p>
            <div class="allergen-banner">
              <strong>Allergy Advice:</strong> ${formatBold(product.allergens)}
            </div>
            <div style="margin-top:20px;">
              <h3 style="font-size:1rem;margin-bottom:10px;">Dietary &amp; Quality Attributes</h3>
              <div class="pdp-dietary-row" style="margin-bottom:0;">
                ${product.dietary.map((d) => `<span class="diet-chip">&#10003; ${escapeHtml(d)}</span>`).join("")}
              </div>
            </div>
          </div>

          <div class="pdp-panel" id="panel-directions" role="tabpanel">
            <h2>Directions for Use &amp; Safety Guidance</h2>
            <div class="directions-grid">
              <div class="direction-step">
                <span class="step-num">1</span>
                <h4>Recommended Dosage</h4>
                <p>${escapeHtml(product.directions.dosage)}</p>
              </div>
              <div class="direction-step">
                <span class="step-num">2</span>
                <h4>How to Take</h4>
                <p>${escapeHtml(product.directions.method)}</p>
              </div>
              <div class="direction-step">
                <span class="step-num">3</span>
                <h4>Important Timing</h4>
                <p>${escapeHtml(product.directions.timing)}</p>
              </div>
            </div>
            <p style="font-size:0.92rem;color:#3d4654;margin-bottom:18px;">
              <strong>Note:</strong> ${escapeHtml(product.directions.notes)}
            </p>
            <div class="caution-box">
              <strong>Important Precautions &amp; Storage</strong>
              ${escapeHtml(product.precautions)}
            </div>
          </div>

          <div class="pdp-panel" id="panel-faqs" role="tabpanel">
            <h2>Frequently Asked Questions — ${escapeHtml(product.name)}</h2>
            <div class="faq-list" style="margin:0;max-width:none;">
              ${product.faqs
                .map(
                  (f, idx) => `
                <div class="faq-item ${idx === 0 ? "open" : ""}">
                  <button type="button" class="faq-q" aria-expanded="${idx === 0 ? "true" : "false"}">
                    <span>${escapeHtml(f.q)}</span>
                    <svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                  <div class="faq-a">${escapeHtml(f.a)}</div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="section related-section">
        <div class="container">
          <div class="section-head" style="margin-bottom:32px;">
            <span class="section-eyebrow">Same Range</span>
            <h2>Other Formulations in ${escapeHtml(range.name)}</h2>
            <p>Compare sister products within the authorised ${escapeHtml(range.name)} range available in pharmacies, chemists &amp; supermarkets islandwide through SMM Halcyon (Pvt) Ltd.</p>
          </div>
          <div class="products-grid related-products-grid">
            ${relatedCards}
          </div>
          <div style="text-align:center;margin-top:28px;">
            <a href="index.html#products" class="btn btn-outline">&larr; Back to All 9 Authorised Products</a>
          </div>
        </div>
      </section>

      <!-- Mobile Sticky Bottom Action Bar -->
      <div class="mobile-pdp-bar" role="region" aria-label="Quick product actions">
        <a href="https://wa.me/${AGENT.whatsappNumber}?text=${waText}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Z"/></svg>
          Find Nearest Outlet
        </a>
        <a href="https://wa.me/${AGENT.whatsappNumber}?text=${waVerifyText}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
          Verify Original
        </a>
      </div>
    `;

    // Bind PDP tabs
    root.querySelectorAll(".pdp-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.pdpTab;
        root.querySelectorAll(".pdp-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        root.querySelectorAll(".pdp-panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${target}`));
      });
    });

    // Print spec sheet
    const printBtn = document.getElementById("printSpecBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  document.addEventListener("DOMContentLoaded", renderProductPage);
})();

