/* ============================================================
   Render the full tour detail page from window.CURRENT_TOUR slug
   ============================================================ */
(function () {
  const slug = window.CURRENT_TOUR;
  const tour = window.TOURS[slug];
  if (!tour) {
    document.getElementById("tourHost").innerHTML =
      "<p style='padding:40px'>Tour not found.</p>";
    return;
  }

  document.title = tour.title + " — GranTickets Paris";

  /* ----- Build star meta ----- */
  const ratingBlock = `<span class="stars">${starsHTML(tour.rating)}</span> <strong>${tour.rating} / 5</strong> · ${tour.reviews.toLocaleString()} Reviews`;

  /* ----- Build badges ----- */
  const badgeHTML = (tour.badges || [])
    .map((b) => {
      const cls = b.toLowerCase().includes("combo")
        ? "badge--combo"
        : b.toLowerCase().includes("top")
        ? "badge--top"
        : b.toLowerCase().includes("free")
        ? "badge--free"
        : "badge--hot";
      return `<span class="badge ${cls}">${b}</span>`;
    })
    .join(" ");

  /* ----- Gallery ----- */
  const imgs = tour.images;
  const thumbsHTML = imgs
    .slice(0, 4)
    .map(
      (src, i) =>
        `<img src="../${src}" class="${i === 0 ? "active" : ""}" alt="thumb ${i}">`
    )
    .join("");
  const moreThumb =
    imgs.length > 4
      ? `<div class="more-thumb">SEE MORE</div>`
      : "";

  /* ----- Specs (right summary) ----- */
  const specsHTML = (tour.features || [])
    .map((f) => `<li>✔ ${f}</li>`)
    .join("");

  /* ----- Contents (combos) ----- */
  const contentsHTML = tour.contents
    ? `
    <div class="tour-section">
      <h3>Contents of the package</h3>
      <div class="body">
        <ul class="checks">
          ${tour.contents.map((c) => `<li>${c}</li>`).join("")}
        </ul>
      </div>
    </div>`
    : "";

  /* ----- Highlights ----- */
  const highlightsHTML = tour.highlights
    ? `
    <div class="tour-section">
      <h3>Highlights</h3>
      <div class="body">
        <ul class="checks">
          ${tour.highlights.map((c) => `<li>${c}</li>`).join("")}
        </ul>
      </div>
    </div>`
    : "";

  /* ----- Overview ----- */
  const overviewHTML = `
    <div class="tour-section">
      <h3>Overview</h3>
      <div class="body">
        ${tour.overview.map((p) => `<p><em>${p}</em></p>`).join("")}
      </div>
    </div>`;

  /* ----- What's included ----- */
  const whatsIncluded = `
    <div class="tour-section">
      <h3>What's Included</h3>
      <div class="body">
        <ul class="checks">${tour.included.map((i) => `<li>${i}</li>`).join("")}</ul>
        ${
          tour.notIncluded && tour.notIncluded.length
            ? `<h4 style="margin-top:14px;font-family:Inter;font-size:15px;color:var(--ink-dark)">Not Included</h4>
               <ul class="crosses">${tour.notIncluded.map((i) => `<li>${i}</li>`).join("")}</ul>`
            : ""
        }
      </div>
    </div>`;

  /* ----- Timeline / Informations ----- */
  const timelineHTML = `
    <div class="tour-section">
      <h3>Informations</h3>
      <div class="body">
        <ul class="timeline">
          ${tour.timeline
            .map(
              (t) =>
                `<li>${t.label ? `<strong>${t.label}</strong> ` : ""}${t.value}</li>`
            )
            .join("")}
        </ul>
        <p class="muted" style="margin-top:14px">You can see these monuments from the boat. The sightseeing makes no stops; only stops at the departure point after the trip.</p>
      </div>
    </div>`;

  /* ----- Additional info ----- */
  const yes = (tour.additionalInfo && tour.additionalInfo.yes) || [];
  const no = (tour.additionalInfo && tour.additionalInfo.no) || [];
  const additionalHTML = `
    <div class="tour-section">
      <h3>Additional info</h3>
      <div class="body">
        <div class="two-col-list">
          <ul class="checks">${yes.map((i) => `<li>${i}</li>`).join("")}</ul>
          <ul class="crosses">${no.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
      </div>
    </div>`;

  /* ----- Location ----- */
  const transportRows = (tour.transport || [])
    .map(
      (t) =>
        `<div style="display:flex;align-items:center;gap:10px;margin:6px 0">
          <span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:${t.color}"></span>
          <span>${t.line}</span>
        </div>`
    )
    .join("");
  const locationHTML = `
    <div class="tour-section">
      <h3>Location</h3>
      <div class="body map-block">
        <div>
          <p>${tour.mapAddress}</p>
          ${transportRows ? `<div style="margin-top:10px"><strong>Public Transportation</strong></div>${transportRows}` : ""}
          <a href="https://www.google.com/maps?q=${encodeURIComponent(
            tour.mapAddress
          )}" target="_blank" class="btn btn-primary btn-sm mt-2">Open in Google Maps</a>
        </div>
        <div class="map-frame"><iframe src="${tour.mapEmbed}" loading="lazy"></iframe></div>
      </div>
    </div>`;

  /* ----- Cancellation ----- */
  const cancellationHTML = `
    <div class="tour-section">
      <h3>Cancellation Policy</h3>
      <div class="body">
        <p>You can cancel up to 24 hours in advance of the experience for a full refund.</p>
        <div class="two-col-list">
          <ul class="checks">
            <li>For a full refund, you must cancel at least 24 hours before the experience's start time.</li>
            <li>If you cancel less than 24 hours before the experience's start time, the amount you paid will not be refunded.</li>
          </ul>
          <ul class="checks">
            <li>Any changes made less than 24 hours before the experience's start time will not be accepted.</li>
            <li>Cut-off times are based on the experience's local time.</li>
            <li>This experience requires good weather. If it's cancelled due to poor weather, you'll be offered a different date or a full refund.</li>
          </ul>
        </div>
      </div>
    </div>`;

  /* ----- Reviews (synthetic data, distributed) ----- */
  const r = tour.reviews;
  const r5 = Math.round(r * 0.78);
  const r4 = Math.round(r * 0.15);
  const r3 = Math.round(r * 0.04);
  const r2 = Math.round(r * 0.02);
  const r1 = r - r5 - r4 - r3 - r2;
  const max = Math.max(r5, r4, r3, r2, r1);
  const bar = (n) => `<div class="bar"><i style="width:${Math.round((n / max) * 100)}%"></i></div>`;
  const reviewsHTML = `
    <div class="tour-section">
      <h3>Reviews</h3>
      <div class="body">
        <div class="reviews-overview">
          <div class="big">
            <div class="num">${tour.rating}</div>
            <div class="stars">${starsHTML(tour.rating)}</div>
            <div class="muted">${tour.reviews.toLocaleString()} reviews</div>
          </div>
          <div class="bars">
            <div class="row"><span>5 stars</span>${bar(r5)}<span>${r5}</span></div>
            <div class="row"><span>4 stars</span>${bar(r4)}<span>${r4}</span></div>
            <div class="row"><span>3 stars</span>${bar(r3)}<span>${r3}</span></div>
            <div class="row"><span>2 stars</span>${bar(r2)}<span>${r2}</span></div>
            <div class="row"><span>1 star</span>${bar(r1)}<span>${r1}</span></div>
          </div>
        </div>
        <div class="review">
          <div class="head"><strong>Sophie M.</strong><span>Mar 2026</span></div>
          <div class="stars">★★★★★</div>
          <p>Absolutely magical experience! Everything was smooth from booking to ticket pickup. Highly recommend GranTickets Paris.</p>
        </div>
        <div class="review">
          <div class="head"><strong>Daniel R.</strong><span>Feb 2026</span></div>
          <div class="stars">★★★★★</div>
          <p>Skip-the-line worked perfectly. We saved hours and had time to enjoy more of Paris. Will book again next time!</p>
        </div>
        <div class="review">
          <div class="head"><strong>Akira T.</strong><span>Jan 2026</span></div>
          <div class="stars">★★★★☆</div>
          <p>Great value, well-organised. The combo ticket made the day really easy. Five stars for the experience.</p>
        </div>
      </div>
    </div>`;

  /* ----- Full layout ----- */
  const oldPriceHTML =
    tour.oldPrice && tour.oldPrice > tour.price
      ? `<span class="old">€ ${tour.oldPrice.toFixed(2)}</span>`
      : "";

  const checkoutLink = `../checkout.html?tour=${tour.slug}`;

  document.getElementById("tourHost").innerHTML = `
    <section class="container">
      <div class="tour-detail">
        <!-- Left: gallery & sections -->
        <div>
          <div class="gallery">
            <div class="gallery-thumbs">
              ${thumbsHTML}
              ${moreThumb}
            </div>
            <div class="gallery-main">
              ${badgeHTML ? `<div class="badge-overlay">${badgeHTML}</div>` : ""}
              <button type="button" class="nav-arrow prev" aria-label="Prev">‹</button>
              <img src="../${imgs[0]}" alt="${tour.title}">
              <button type="button" class="nav-arrow next" aria-label="Next">›</button>
            </div>
          </div>

          ${contentsHTML}
          ${overviewHTML}
          ${highlightsHTML}
          ${whatsIncluded}
          <p class="text-center mt-2"><a href="${checkoutLink}" class="btn btn-primary btn-lg">Buy your ticket now!</a></p>
          ${timelineHTML}
          ${additionalHTML}
          ${locationHTML}
          ${cancellationHTML}
          ${reviewsHTML}
        </div>

        <!-- Right: pricing summary -->
        <aside>
          <div class="tour-summary">
            <h1>${tour.title}</h1>
            <div class="rating-row">${ratingBlock}</div>
            <div class="price-block">
              <div class="lab">Now Only:</div>
              <div><span class="new">€ ${tour.price.toFixed(2)}</span></div>
              ${
                oldPriceHTML
                  ? `<div style="font-size:13px"><span style="color:var(--muted)">from</span> ${oldPriceHTML}</div>`
                  : ""
              }
            </div>
            <a href="${checkoutLink}" class="btn btn-success btn-block btn-lg">Check availability</a>
            <ul class="specs">${specsHTML}</ul>
            <div class="share">📤 Share</div>
          </div>
        </aside>
      </div>
    </section>

    <!-- Similar offers -->
    <section class="section section--soft">
      <div class="container">
        <div class="section-head">
          <h2>Similar offers <span class="flag">🇫🇷</span></h2>
        </div>
        <div class="tour-grid" data-similar="${tour.slug}"></div>
      </div>
    </section>
  `;

  /* Re-init gallery + similar grid after dynamic insertion */
  initGallery();
  document.querySelectorAll("[data-tour-grid]").forEach((grid) => {
    const category = grid.dataset.tourGrid;
    const exclude = grid.dataset.exclude || "";
    const limit = parseInt(grid.dataset.limit || "0", 10);
    renderTourGrid(grid, category, exclude.split(","), limit);
  });
  document.querySelectorAll("[data-similar]").forEach((s) => {
    renderTourGrid(s, "all", [s.dataset.similar], 4);
  });
  document.querySelectorAll(".tour-section h3").forEach((h) => {
    h.addEventListener("click", () => h.parentElement.classList.toggle("collapsed"));
  });
})();
