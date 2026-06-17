# GranTickets Paris — Premium Paris Booking System

A modern, fully responsive tour & ticket booking website for three flagship Paris experiences: **Eiffel Tower**, **Louvre Museum**, and **Seine River Cruises**.

The site ships **9 bookable tours**, full tour detail pages, a real calendar booking system, and pixel-clean Trevana-inspired UI in the GranTickets Paris brand colors (deep navy + gold).

---

## ✨ Features

- **5 main pages**: Home · Eiffel Tower · Louvre Museum · Seine River Cruise · Contact
- **9 detailed tour pages** auto-generated from a single template + tour-data file
- **Full booking flow**: tour detail → date & time → guest counter → contact form → confirmation
- **Custom JS calendar** with month nav, today indicator, past-date lockout, time-slot picker
- **Live order summary** that recalculates total as the user picks date/time/guests
- **Mobile-first responsive design** with hamburger menu, fluid typography & grids
- **Image gallery** with thumbnails, prev/next arrows on tour pages
- **Accordion sections** (Overview, What's Included, Information, etc.)
- **Reviews block** with star distribution bars
- **Embedded Google Maps** + transport info for each tour
- **Similar offers carousel** auto-generated from the tour database
- **Form validation** + toast notifications
- **Newsletter, contact form, partners, blog** sections on the home page

---

## 📁 Project structure

```
granticketsparis/
├── index.html              ← Home (Home1 style: hero, top offers, blog, partners, why-us)
├── eiffel-tower.html       ← Category page
├── louvre-museum.html      ← Category page
├── seine-cruise.html       ← Category page
├── checkout.html           ← Booking flow (calendar + guests + payment form)
├── contact.html            ← Contact info + form + map
├── tours/                  ← 9 tour detail pages (rendered from shared template)
│   ├── eiffel-tower-second-floor.html
│   ├── bateaux-parisiens-1h-sightseeing-cruise.html
│   ├── boat-tour-eiffel-combo.html
│   ├── lunch-cruise.html
│   ├── dinner-cruise-830pm.html
│   ├── boat-louvre-combo.html
│   ├── louvre-museum-entry.html
│   ├── louvre-audioguide.html
│   └── triple-combo.html
├── assets/
│   ├── css/style.css       ← Full design system (~1000 lines)
│   ├── js/
│   │   ├── tours.js        ← Tour database (data only)
│   │   ├── main.js         ← Nav, card renderer, gallery, calendar widget class
│   │   ├── tour-detail.js  ← Builds the full tour detail layout from data
│   │   └── booking.js      ← Powers checkout: calendar, guests, totals, validation
│   └── images/
│       ├── logo.png        ← GranTickets Paris logo
│       ├── eiffel/         ← Eiffel Tower photos
│       ├── louvre/         ← Louvre Museum photos
│       ├── seine/          ← Seine cruise photos
│       └── hero/           ← Hero banners
├── server.js               ← Tiny Node static server for local preview
└── README.md
```

---

## 🚀 Running it locally

The site is 100 % static — no build step, no dependencies. Just open `index.html` in your browser, or use the included Node helper to avoid `file://` quirks:

```bash
cd granticketsparis
node server.js
# → http://localhost:5173
```

Any other static-file server works too (`npx serve`, `live-server`, VS Code Live Server, etc.).

---

## 🧩 The 9 tours included

| Tour                                                              | Pages it appears on              | From   |
|-------------------------------------------------------------------|----------------------------------|--------|
| Paris: Eiffel Tower – Entry Ticket Second Floor                   | Home, Eiffel                     | € 24.90|
| Paris: Bateaux Parisiens 1-hour Sightseeing Cruise – Entry Tickets| Home, Eiffel, Seine              | € 18.90|
| Paris: 1-Hour Boat Tour + Eiffel Tower Entry (COMBO)              | Home, Eiffel, Seine              | € 45.90|
| Paris: Lunch Cruise                                               | Home, Seine                      | € 68.00|
| Paris: Boat 3-Course Dinner Cruise at 8:30pm                      | Seine                            | € 115.00|
| Paris: 1-Hour Boat Tour + Louvre Museum Entry (COMBO)             | Seine, Louvre                    | € 45.90|
| Louvre Museum – Entry Tickets                                     | Home, Louvre                     | € 39.90|
| Louvre Museum with Audioguide – Entry Tickets                     | Louvre                           | € 49.90|
| Paris: 1-Hour Boat Tour + Eiffel Tower + Louvre Museum (Combo)    | Home, Eiffel, Seine, Louvre      | € 62.90|

Tour data lives in `assets/js/tours.js` — edit prices, descriptions, badges, images, timeline, etc. there and every page that consumes the tour updates instantly.

---

## 🎨 Design tokens

```css
--brand:       #0b1f4d   /* deep navy (matches logo)  */
--gold:        #c9a24a   /* logo gold                 */
--accent:      #d4192f   /* french flag red           */
--ink-dark:    #0e1729   /* primary heading color     */
--bg-soft:     #f6f8fb   /* alternating section bg    */
```

Typography: **Playfair Display** for headings (elegant editorial feel), **Inter** for UI/body.

---

## 🔌 Migrating to WordPress (Trevana theme)

The HTML structure intentionally mirrors how the **Trevana** theme (folder `template/trevana_theme.zip`) renders its booking objects — same card shape, badge slots, gallery layout, summary sidebar, accordions and reviews bars. To port:

1. Install Trevana + child theme + included plugins (`apus-frame`, `revslider`, `wp-private-message`).
2. Create a custom post type for "Booking Object" with the same fields as in `assets/js/tours.js`.
3. Drop a screenshot of each section into Elementor as a starting layout.
4. Re-use the CSS as a child-theme stylesheet — variables, classes and spacing are already named to align with Trevana's conventions.

---

## 📜 License

Built for the GranTickets Paris client project. Imagery is provided by the client (`images-ideas/`).
