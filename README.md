# 🎫 GranTickets Paris

**Premium Paris Tour & Ticket Booking Platform**

A modern, fully responsive booking website for three flagship Paris experiences: **Eiffel Tower**, **Louvre Museum**, and **Seine River Cruises**. Features a complete booking flow with a custom calendar system, live pricing calculator, and a polished UI inspired by luxury travel brands.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-active-green.svg)

---

## ✨ Key Features

### 🎯 Booking System
- **9 Premium Tours** across 3 categories with detailed pages
- **Custom Calendar Widget** with month navigation, date selection, and time slots
- **Live Order Summary** that recalculates totals in real-time
- **Guest Counter** supporting multiple guest types (Adults, Children, Seniors)
- **Complete Booking Flow**: Tour Detail → Date/Time Selection → Guest Configuration → Checkout

### 🎨 User Experience
- **Fully Responsive Design** - Mobile-first approach with hamburger menu
- **Dynamic Gallery System** with thumbnails, lightbox, and navigation
- **Accordion Sections** for tour information (Overview, What's Included, etc.)
- **Interactive Reviews Block** with star distribution visualizations
- **Form Validation** with real-time feedback and toast notifications
- **Embedded Google Maps** for tour locations with transport info

### 📱 Content & Marketing
- **5 Main Pages**: Home, Eiffel Tower, Louvre Museum, Seine Cruises, Contact
- **Home Page Features**: Hero section, featured offers, blog, partner logos, testimonials, newsletter signup
- **Auto-Generated Tour Pages** from centralized data structure
- **Similar Offers Carousel** recommending related tours
- **Newsletter & Contact Forms** with validation

### 🔧 Technical Features
- **No Build Required** - Pure HTML, CSS, JavaScript
- **Static File Server** for local development and testing
- **SEO Optimized** with meta descriptions and structured data
- **Brand-Consistent Design** with navy and gold color scheme

---

## 📁 Project Structure

```
granticketsparis/
├── index.html                    ← Homepage (hero, featured tours, blog, partners)
├── eiffel-tower.html             ← Eiffel Tower category page
├── louvre-museum.html            ← Louvre Museum category page
├── seine-cruise.html             ← Seine River Cruises category page
├── checkout.html                 ← Booking checkout (calendar + guests + payment form)
├── contact.html                  ← Contact page with form and map
├── server.js                     ← Local development server
│
├── assets/
│   ├── css/
│   │   └── style.css             ← Complete design system (~1000 lines, responsive grid)
│   │
│   ├── js/
│   │   ├── tours.js              ← Tour database with 9 tours and pricing
│   │   ├── booking.js            ← Booking flow logic (calendar, guests, calculations)
│   │   ├── tour-detail.js        ← Tour detail page functionality
│   │   └── main.js               ← Global utilities (nav, modals, animations)
│   │
│   └── images/
│       ├── hero/                 ← Homepage hero images
│       ├── eiffel/               ← Eiffel Tower gallery
│       ├── louvre/               ← Louvre Museum gallery
│       ├── seine/                ← Seine cruises gallery
│       ├── blog/                 ← Blog post images
│       └── partners/             ← Partner logos
│
└── tours/                        ← 9 detailed tour pages
    ├── eiffel-tower-second-floor.html
    ├── bateaux-parisiens-1h-sightseeing-cruise.html
    ├── boat-tour-eiffel-combo.html
    ├── boat-louvre-combo.html
    ├── lunch-cruise.html
    ├── dinner-cruise-830pm.html
    ├── louvre-audioguide.html
    ├── louvre-museum-entry.html
    └── triple-combo.html
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code recommended)

### Installation & Setup

1. **Clone or download the repository**
   ```bash
   cd granticketsparis
   ```

2. **Install dependencies** (if any)
   ```bash
   # No npm dependencies required - this is a vanilla JS project
   # Optional: Install Node.js to run the local server
   ```

3. **Start the development server**
   ```bash
   node server.js
   ```
   The server will start on `http://localhost:5173` (or next available port)

4. **Open in browser**
   - Navigate to `http://localhost:5173`
   - Or open `index.html` directly in your browser

### Development Without Server
You can open any HTML file directly in your browser without running the server. The server is useful for:
- Testing relative paths consistently
- Proper MIME type handling
- Development convenience

---

## 📖 How to Use

### For Users
1. **Browse Tours** - Visit the category pages or home page
2. **Select a Tour** - Click on a tour card to view details
3. **Pick Date & Time** - Use the interactive calendar widget
4. **Configure Guests** - Select number of adults, children, and seniors
5. **Review Order** - Check the live price summary on the right
6. **Proceed to Checkout** - Enter contact details and complete booking

### For Developers

#### Adding a New Tour
1. Open `assets/js/tours.js`
2. Add a new tour object to the `TOURS` object with required properties:
   ```javascript
   "your-tour-slug": {
     id: 10,
     slug: "your-tour-slug",
     title: "Tour Title",
     price: 49.99,
     images: ["path/to/image1.jpg", ...],
     // ... other properties
   }
   ```
3. Create corresponding HTML page in `tours/` folder
4. Link it from category pages

#### Customizing Pricing
- Edit `assets/js/tours.js` - Update `price` and `oldPrice` fields
- Pricing is automatically recalculated based on guest count

#### Modifying Design
- All styles in `assets/css/style.css`
- Color scheme: Navy (#1a2a4a) + Gold (#d4a574)
- Mobile breakpoints: 768px, 1024px, 1280px
- Uses flexbox and CSS Grid for layout

#### JavaScript Modules
- **tours.js** - Data layer (tour info and pricing)
- **booking.js** - Checkout page logic (calendar, guest counter, calculations)
- **tour-detail.js** - Individual tour page functionality
- **main.js** - Shared utilities (navigation, animations, form validation)

---

## 🎨 Design System

### Colors
- **Primary Navy**: `#1a2a4a`
- **Accent Gold**: `#d4a574`
- **Light Background**: `#f5f5f5`
- **Text Dark**: `#2c3e50`

### Typography
- **Headings**: Playfair Display (serif, luxury feel)
- **Body**: Inter (clean, modern sans-serif)
- Font weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Layout
- **Container Width**: 1200px max
- **Grid System**: 12-column responsive grid
- **Mobile First**: Responsive design starting from 320px
- **Spacing**: 8px base unit for consistent rhythm

### Components
- Responsive cards with hover effects
- Custom calendar widget
- Accordion sections for content organization
- Image galleries with lightbox
- Toast notifications for feedback
- Form validation with error messages

---

## 🔌 Browser Support

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (not supported)

---

## 📊 Tour Offerings

| Tour | Category | Duration | Price |
|------|----------|----------|-------|
| Eiffel Tower - Second Floor | Eiffel Tower | 1 hour | €24.90 |
| Louvre Museum Entry | Louvre | 3 hours | €19.90 |
| 1h Sightseeing Cruise | Seine River | 1 hour | €15.00 |
| Lunch Cruise | Seine River | 2.5 hours | €69.00 |
| Dinner Cruise 8:30 PM | Seine River | 3 hours | €99.00 |
| Boat + Eiffel Combo | Combo | 2 hours | €79.00 |
| Boat + Louvre Combo | Combo | 4 hours | €74.00 |
| Audioguide Tour | Louvre | 2 hours | €12.00 |
| Triple Combo Package | Combo | Full Day | €149.00 |

---

## 🛠️ Development Tips

### Common Tasks

**Deploy to production:**
- Upload all files to your web hosting
- Ensure paths are relative (they already are)
- Test all booking flows in production environment

**Update tour images:**
- Replace images in `assets/images/[category]/` folders
- Update image paths in `assets/js/tours.js`
- Supports: JPG, PNG, WebP formats

**Change contact information:**
- Edit phone/email in top bar of all HTML files
- Update footer contact details
- Modify contact form endpoint if using backend

**Add new pages:**
- Create HTML file with same structure as existing pages
- Import CSS stylesheet: `<link rel="stylesheet" href="assets/css/style.css" />`
- Include JS files as needed
- Add navigation link to all pages

### Performance Optimizations
- ✅ Images are optimized for web
- ✅ CSS is minified and organized
- ✅ No external dependencies (except Google Fonts)
- ✅ JavaScript is vanilla (no jQuery or frameworks)
- 💡 Consider lazy-loading images for production

---

## 🔒 Security Notes

- This is a frontend-only booking interface
- No payment processing is integrated (ready for Stripe/PayPal)
- Form submissions should be handled by backend service
- Always validate input on server-side
- Keep tour pricing in a secure backend database for production

---

## 📝 License

This project is available under the MIT License.

---

## 🤝 Support & Contact

- **Email**: sales@granticketsparis.com
- **Phone**: +1 217 64 56 649
- **Website**: [Your domain here]

---

## 🎯 Future Enhancements

- [ ] Multi-language support
- [ ] User accounts and booking history
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Email confirmation system
- [ ] Admin dashboard for tour management
- [ ] Customer reviews system
- [ ] Promo code functionality
- [ ] Advanced analytics and reporting

---

**Last Updated**: June 2026  
**Status**: Production Ready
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
