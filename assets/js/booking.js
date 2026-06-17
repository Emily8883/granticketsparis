/* ============================================================
   GranTickets Paris — Checkout booking logic
   ============================================================ */
(function () {
  const params = new URLSearchParams(location.search);
  const tourId = params.get("tour") || "eiffel-tower-second-floor";
  const dateParam = params.get("date");

  const tour = (window.TOURS && window.TOURS[tourId]) || Object.values(window.TOURS)[0];
  if (!tour) return;

  /* ----- Fill product summary on the right ----- */
  const sumImg = document.getElementById("sumImg");
  const sumTitle = document.getElementById("sumTitle");
  const sumDate = document.getElementById("sumDate");
  const sumTime = document.getElementById("sumTime");
  const sumGuests = document.getElementById("sumGuests");
  const sumTotal = document.getElementById("sumTotal");
  const sumRating = document.getElementById("sumRating");

  if (sumImg) sumImg.src = tour.images[0];
  if (sumTitle) sumTitle.textContent = tour.title;
  if (sumRating)
    sumRating.innerHTML = `★ ${tour.rating} rating by ${tour.reviews.toLocaleString()} customers`;

  /* ----- Render guest counters ----- */
  const guests = {};
  window.GUEST_TYPES.forEach((g) => (guests[g.id] = 0));

  const guestsHost = document.getElementById("guestsHost");
  if (guestsHost) {
    guestsHost.innerHTML = window.GUEST_TYPES.map((g) => {
      const unit = (tour.price * g.multiplier).toFixed(2);
      return `
      <div class="guest-row" data-id="${g.id}">
        <div class="label">
          <div class="name">${g.name} <span class="meta">(${g.meta})</span></div>
          <div class="meta">Minimum: ${g.min}, Maximum: ${g.max}</div>
        </div>
        <div class="qty">
          <button type="button" class="dec" aria-label="decrease">−</button>
          <input type="text" value="0" readonly>
          <button type="button" class="inc" aria-label="increase">+</button>
        </div>
        <div class="row-price">€ ${unit}</div>
      </div>`;
    }).join("");

    guestsHost.querySelectorAll(".guest-row").forEach((row) => {
      const id = row.dataset.id;
      const g = window.GUEST_TYPES.find((x) => x.id === id);
      const input = row.querySelector("input");
      const inc = row.querySelector(".inc");
      const dec = row.querySelector(".dec");
      const change = (delta) => {
        const v = Math.max(g.min, Math.min(g.max, guests[id] + delta));
        guests[id] = v;
        input.value = v;
        dec.disabled = v <= g.min;
        recalc();
      };
      inc.addEventListener("click", () => change(1));
      dec.addEventListener("click", () => change(-1));
      dec.disabled = true;
    });
  }

  /* ----- Calendar ----- */
  let selectedDate = null;
  let selectedTime = null;

  const fmt = (d) =>
    d ? d.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "2-digit" }) : "—";

  if (dateParam) {
    const d = new Date(dateParam);
    if (!isNaN(+d)) selectedDate = d;
  }

  const calEl = document.getElementById("calendar");
  if (calEl) {
    new BookingCalendar(calEl, {
      selected: selectedDate,
      onSelect: (d) => {
        selectedDate = d;
        if (sumDate) sumDate.textContent = fmt(d);
        recalc();
      }
    });
    if (selectedDate && sumDate) sumDate.textContent = fmt(selectedDate);
  }

  /* ----- Time slot picker ----- */
  const TIMES = ["09:30", "10:30", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"];
  const timeHost = document.getElementById("timeHost");
  if (timeHost) {
    timeHost.innerHTML = TIMES.map((t) => `<div class="time-pill" data-t="${t}">${t}</div>`).join("");
    timeHost.querySelectorAll(".time-pill").forEach((p) => {
      p.addEventListener("click", () => {
        timeHost.querySelectorAll(".time-pill").forEach((x) => x.classList.remove("selected"));
        p.classList.add("selected");
        selectedTime = p.dataset.t;
        if (sumTime) sumTime.textContent = selectedTime;
        recalc();
      });
    });
  }

  /* ----- Recalculate total ----- */
  function recalc() {
    let total = 0;
    let totalGuests = 0;
    window.GUEST_TYPES.forEach((g) => {
      const qty = guests[g.id] || 0;
      total += qty * tour.price * g.multiplier;
      totalGuests += qty;
    });
    if (sumTotal) sumTotal.textContent = "€ " + total.toFixed(2);
    if (sumGuests) sumGuests.textContent = totalGuests + (totalGuests === 1 ? " guest" : " guests");
  }
  recalc();

  /* ----- Submit ----- */
  const form = document.getElementById("checkoutForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const totalGuests = Object.values(guests).reduce((a, b) => a + b, 0);
      if (!selectedDate) return showToast("Please select a date.", "error");
      if (!selectedTime) return showToast("Please select a time slot.", "error");
      if (totalGuests < 1) return showToast("Please add at least one guest.", "error");
      const fn = document.getElementById("fullname").value.trim();
      const em = document.getElementById("email").value.trim();
      const ph = document.getElementById("phone").value.trim();
      if (!fn || !em || !ph) return showToast("Please fill all contact fields.", "error");
      showToast("Booking confirmed! Confirmation email sent to " + em, "success");
      setTimeout(() => {
        form.reset();
      }, 800);
    });
  }
})();
