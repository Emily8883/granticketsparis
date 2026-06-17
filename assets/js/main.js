/* ============================================================
   GranTickets Paris — Shared scripts
   ============================================================ */

/* Mobile nav toggle */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".mobile-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  // Active link based on URL (handles /tours/<slug>.html too)
  const path = location.pathname.split("/").pop() || "index.html";
  const inTours = location.pathname.includes("/tours/");
  const slug = inTours ? (window.CURRENT_TOUR || "") : "";
  const cat =
    slug && window.TOURS && window.TOURS[slug]
      ? (window.TOURS[slug].categories || [])[0]
      : "";
  document.querySelectorAll(".main-nav a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    const aCat = a.dataset.cat || "";
    const hrefName = href.split("/").pop();
    if (hrefName === path) a.classList.add("active");
    if (cat && aCat === cat) a.classList.add("active");
  });

  // Accordion sections in tour detail
  document.querySelectorAll(".tour-section h3").forEach((h) => {
    h.addEventListener("click", () => h.parentElement.classList.toggle("collapsed"));
  });

  // Newsletter form
  const nl = document.querySelector("form.newsletter-form");
  if (nl) {
    nl.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Merci! You are now subscribed to GranTickets Paris updates.", "success");
      nl.reset();
    });
  }

  // Contact form
  const cf = document.querySelector("form.contact-form");
  if (cf) {
    cf.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Message sent! We'll get back to you within 24h.", "success");
      cf.reset();
    });
  }

  // Init any auto-loaded tour grids
  document.querySelectorAll("[data-tour-grid]").forEach((grid) => {
    const category = grid.dataset.tourGrid;
    const exclude = grid.dataset.exclude || "";
    const limit = parseInt(grid.dataset.limit || "0", 10);
    renderTourGrid(grid, category, exclude.split(","), limit);
  });

  // Image gallery on tour detail
  initGallery();

  // Render featured "similar offers" carousel area
  document.querySelectorAll("[data-similar]").forEach((s) => {
    const exclude = s.dataset.similar;
    renderTourGrid(s, "all", [exclude], 4);
  });
});

/* ===== Toast notification ===== */
function showToast(message, type = "") {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.className = "toast " + type;
  t.textContent = message;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

/* ===== Render a tour card ===== */
function buildTourCard(tour) {
  const badges = (tour.badges || [])
    .map((b) => {
      const cls = b.toLowerCase().includes("combo")
        ? "badge--combo"
        : b.toLowerCase().includes("top")
        ? "badge--top"
        : b.toLowerCase().includes("free")
        ? "badge--free"
        : b.toLowerCase().includes("skip")
        ? "badge--skip"
        : "badge--hot";
      return `<span class="badge ${cls}">${b}</span>`;
    })
    .join("");

  const features = (tour.features || [])
    .slice(0, 4)
    .map((f) => `<li>${f}</li>`)
    .join("");

  const old =
    tour.oldPrice && tour.oldPrice > tour.price
      ? `<span class="old">€ ${tour.oldPrice.toFixed(2)}</span>`
      : "";

  return `
    <article class="tour-card">
      <a href="tours/${tour.slug}.html" class="tour-card-media">
        <img src="${tour.images[0]}" alt="${tour.title}" loading="lazy">
        <div class="tour-card-badges">${badges}</div>
        <span class="tour-card-location">📍 ${tour.location}</span>
        <span class="tour-card-reviews">${tour.reviews.toLocaleString()} reviews</span>
      </a>
      <div class="tour-card-body">
        <div class="tour-rating">
          <span class="stars">${starsHTML(tour.rating)}</span>
          <span>${tour.rating}</span>
        </div>
        <h3 class="tour-card-title"><a href="tours/${tour.slug}.html">${tour.title}</a></h3>
        <ul class="tour-features">${features}</ul>
        <div class="tour-card-foot">
          <div class="price">
            <small>from</small>
            <div>${old} <span class="new">€ ${tour.price.toFixed(2)}</span></div>
          </div>
          <a href="tours/${tour.slug}.html" class="btn btn-success btn-sm">Check availability</a>
        </div>
      </div>
    </article>
  `;
}

/* Helper to make paths relative depending on page location */
function withBase(html) {
  // tour detail pages are inside /tours/ so they need ../ prefix
  if (location.pathname.includes("/tours/")) {
    return html
      .replace(/src="assets\//g, 'src="../assets/')
      .replace(/href="assets\//g, 'href="../assets/')
      .replace(/href="tours\//g, 'href="')
      .replace(/src="tours\//g, 'src="');
  }
  return html;
}

function renderTourGrid(target, category, excludes = [], limit = 0) {
  const all = Object.values(window.TOURS);
  let list =
    category === "all"
      ? all
      : all.filter((t) => t.categories && t.categories.includes(category));
  list = list.filter((t) => !excludes.includes(t.slug));
  if (limit > 0) list = list.slice(0, limit);
  target.innerHTML = withBase(list.map(buildTourCard).join(""));
}

/* ===== Tour detail gallery (thumbnail switcher) ===== */
function initGallery() {
  const main = document.querySelector(".gallery-main img");
  if (!main) return;
  const thumbs = document.querySelectorAll(".gallery-thumbs img");
  thumbs.forEach((t) => {
    t.addEventListener("click", () => {
      thumbs.forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      main.src = t.src;
    });
  });
  const prev = document.querySelector(".gallery-main .prev");
  const next = document.querySelector(".gallery-main .next");
  if (prev && next) {
    let i = 0;
    const list = Array.from(thumbs);
    const go = (delta) => {
      i = (i + delta + list.length) % list.length;
      list.forEach((x) => x.classList.remove("active"));
      list[i].classList.add("active");
      main.src = list[i].src;
    };
    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));
  }
}

/* ============================================================
   Booking Calendar Widget
   Used on tour detail (compact) and checkout (full)
   ============================================================ */
class BookingCalendar {
  constructor(el, opts = {}) {
    this.el = el;
    this.opts = opts;
    this.today = new Date();
    this.today.setHours(0, 0, 0, 0);
    this.view = new Date(this.today);
    this.selected = opts.selected ? new Date(opts.selected) : null;
    this.minDate = opts.minDate || new Date(this.today);
    this.onSelect = opts.onSelect || (() => {});
    this.render();
  }
  prev() {
    this.view = new Date(this.view.getFullYear(), this.view.getMonth() - 1, 1);
    this.render();
  }
  next() {
    this.view = new Date(this.view.getFullYear(), this.view.getMonth() + 1, 1);
    this.render();
  }
  render() {
    const y = this.view.getFullYear();
    const m = this.view.getMonth();
    const monthNames = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];
    const first = new Date(y, m, 1);
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const startDow = (first.getDay() + 6) % 7; // start on Monday

    let html = `
      <div class="cal-head">
        <button type="button" class="prev" aria-label="Prev">‹</button>
        <h4>${monthNames[m]} ${y}</h4>
        <button type="button" class="next" aria-label="Next">›</button>
      </div>
      <div class="cal-grid">
        ${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
          .map((d) => `<div class="cal-dow">${d}</div>`)
          .join("")}
    `;
    for (let i = 0; i < startDow; i++) html += `<div></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(y, m, d);
      const isDisabled = date < this.minDate;
      const isToday = +date === +this.today;
      const isSelected = this.selected && +date === +this.selected;
      html += `<div class="cal-day ${isDisabled ? "disabled" : ""} ${isToday ? "today" : ""} ${
        isSelected ? "selected" : ""
      }" data-d="${d}">${d}</div>`;
    }
    html += `</div>`;
    this.el.innerHTML = html;

    this.el.querySelector(".prev").addEventListener("click", () => this.prev());
    this.el.querySelector(".next").addEventListener("click", () => this.next());
    this.el.querySelectorAll(".cal-day").forEach((dEl) => {
      if (dEl.classList.contains("disabled") || !dEl.dataset.d) return;
      dEl.addEventListener("click", () => {
        const d = parseInt(dEl.dataset.d, 10);
        this.selected = new Date(y, m, d);
        this.render();
        this.onSelect(this.selected);
      });
    });
  }
}
window.BookingCalendar = BookingCalendar;
