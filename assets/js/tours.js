/* ============================================================
   GranTickets Paris — Tour Database
   Each tour has: id, slug, title, category, page tags, prices,
   features, gallery, overview, included, info, timeline,
   additional info, location, reviews data.
   ============================================================ */

window.TOURS = {
  "eiffel-tower-second-floor": {
    id: 36,
    slug: "eiffel-tower-second-floor",
    title: "Paris: Eiffel Tower – Entry Ticket Second Floor",
    short: "Paris: Eiffel Tower",
    categories: ["eiffel", "home"],
    badges: ["Highly Recommended"],
    rating: 4.8,
    reviews: 766,
    price: 24.9,
    oldPrice: 29.9,
    duration: "1 hour",
    location: "Paris",
    mapAddress: "Eiffel Tower, Champ de Mars, 5 Av. Anatole France, 75007 Paris",
    mapEmbed:
      "https://www.google.com/maps?q=Eiffel%20Tower%20Paris&output=embed",
    images: [
      "assets/images/eiffel/eiffel-day.jpg",
      "assets/images/eiffel/eiffel-night.jpg",
      "assets/images/eiffel/eiffel-sky.jpg",
      "assets/images/eiffel/eiffel-iconic.jpg",
      "assets/images/eiffel/eiffel-1.webp",
      "assets/images/eiffel/eiffel-2.webp"
    ],
    features: ["Free Cancellation", "Instant Confirm", "Mobile Ticket", "Flexible Hours"],
    overview: [
      "An hour-long tour of the Eiffel Tower awaits you! Spend some time exploring the landmark on your own!",
      "This is Paris' most famous landmark, and if you are in Paris, you should not miss this experience. Visit the 2nd floor of the Eiffel Tower for a wonderful panoramic view!"
    ],
    included: [
      "Tickets for 2nd floor of the Eiffel Tower",
      "Optionally, you can have lunch or dinner on the 1st floor in a beautiful restaurant",
      "Admire the city of Paris from the iconic Eiffel Tower and marvel at the significant landmarks",
      "There is no time limit on how much time you can stay, you can stay as long as you'd like"
    ],
    notIncluded: ["Hotel pickup & drop-off", "Food & drinks", "Personal expenses"],
    timeline: [
      { label: "Meeting Point:", value: "at the Eiffel Tower main entrance" },
      { label: "Visit:", value: "2nd floor of the Eiffel Tower" },
      { label: "View:", value: "panoramic view over Paris monuments" },
      { label: "Optional:", value: "lunch / dinner on the 1st floor" },
      { label: "Get Back to:", value: "ground level whenever you'd like" }
    ],
    additionalInfo: {
      yes: [
        "Near public transportation",
        "Most travelers can participate",
        "Confirmation will be received at time of booking"
      ],
      no: ["Not wheelchair accessible", "Children must be accompanied by an adult"]
    },
    transport: [
      { line: "Metro Bir-Hakeim", color: "#16a34a" },
      { line: "Metro Trocadéro", color: "#f59e0b" },
      { line: "RER C Champ de Mars Tour Eiffel", color: "#374151" },
      { line: "Bus 42, 69, 82, 87 – Champ de Mars", color: "#374151" }
    ]
  },

  "bateaux-parisiens-1h-sightseeing-cruise": {
    id: 38,
    slug: "bateaux-parisiens-1h-sightseeing-cruise",
    title: "Paris: Bateaux Parisiens 1-hour Sightseeing Cruise – Entry Tickets",
    short: "Paris: Bateaux Parisiens Cruise",
    categories: ["eiffel", "seine", "home"],
    badges: ["Highly Recommended"],
    rating: 4.6,
    reviews: 1758,
    price: 18.9,
    oldPrice: 22.0,
    duration: "1 hour",
    location: "Paris",
    mapAddress: "Port de la Bourdonnais, 75007 Paris, France",
    mapEmbed:
      "https://www.google.com/maps?q=Port%20de%20la%20Bourdonnais%20Paris&output=embed",
    images: [
      "assets/images/seine/cruise-1.webp",
      "assets/images/seine/cruise-2.webp",
      "assets/images/seine/cruise-3.webp",
      "assets/images/seine/seine-eiffel.jpg",
      "assets/images/seine/seine-1.jpg"
    ],
    features: ["Free Cancellation", "Instant Confirm", "Mobile Ticket", "Flexible Hours"],
    overview: [
      "Admire the iconic landmarks of Paris on a relaxing cruise on the Seine!",
      "Listen to audio-guided commentary and explore sights such as the Eiffel Tower and Notre-Dame, Louvre Museum, Musée d'Orsay and much of the Famous Attractions in Paris!"
    ],
    included: [
      "1-Hour Sightseeing Cruise with Audioguide",
      "Multi-language audio commentary",
      "Sightseeing through Paris from the river",
      "Mobile ticket"
    ],
    notIncluded: ["Hotel pickup & drop-off", "Food & drinks", "Gratuities"],
    timeline: [
      { label: "Boat Tour Starts:", value: "from the Eiffel Tower" },
      { label: "", value: "Les Invalides" },
      { label: "", value: "Musée d'Orsay" },
      { label: "", value: "Île de la Cité" },
      { label: "", value: "Notre-Dame Cathedral" },
      { label: "", value: "Hôtel de Ville" },
      { label: "", value: "Louvre Museum" },
      { label: "", value: "Place de la Concorde" },
      { label: "", value: "Grand Palais" },
      { label: "Get Back to the:", value: "Eiffel Tower where the program starts" }
    ],
    additionalInfo: {
      yes: [
        "Service animals allowed",
        "Near public transportation",
        "Infants must sit on laps",
        "Most travelers can participate",
        "Stroller accessible"
      ],
      no: ["Not wheelchair accessible"]
    }
  },

  "boat-tour-eiffel-combo": {
    id: 40,
    slug: "boat-tour-eiffel-combo",
    title: "Paris: 1-Hour Boat Tour + Eiffel Tower Entry (COMBO Tickets)",
    short: "Boat + Eiffel COMBO",
    categories: ["eiffel", "seine", "home"],
    badges: ["Combo Tickets", "Top Pick"],
    rating: 4.5,
    reviews: 1321,
    price: 45.9,
    oldPrice: 49.9,
    duration: "Half day",
    location: "Paris",
    mapAddress: "Eiffel Tower, Champ de Mars, 75007 Paris",
    mapEmbed:
      "https://www.google.com/maps?q=Eiffel%20Tower%20Paris&output=embed",
    images: [
      "assets/images/seine/cruise-2.webp",
      "assets/images/eiffel/eiffel-day.jpg",
      "assets/images/eiffel/eiffel-night.jpg",
      "assets/images/seine/cruise-3.webp",
      "assets/images/eiffel/eiffel-iconic.jpg"
    ],
    features: ["Free Cancellation", "Instant Confirm", "Mobile Ticket", "Flexible Hours", "COVID-19 precautions"],
    overview: [
      "On a leisurely River Seine tour, take in the famous Parisian landmarks. This Bateaux Parisiens river cruise offers a relaxing journey along the Seine. Pass by the Eiffel Tower, Notre Dame Cathedral, and notable bridges like the Pont Neuf as you cruise past Paris.",
      "You can tour the Eiffel Tower for an hour after enjoying a sail along the Seine. Take some time to independently explore the landmark. This ticket includes admission to both the Cruise and the Eiffel Tower!"
    ],
    contents: [
      "Paris: Bateaux Parisiens 1-hour Sightseeing Cruise – Entry Tickets",
      "Paris: Eiffel Tower – Entry Ticket Second Floor"
    ],
    included: [
      "1-Hour Sightseeing Cruise with Audioguide",
      "Access the Eiffel Tower 2nd floor by stairs",
      "Mobile ticket",
      "Multi-language audio commentary"
    ],
    notIncluded: ["Hotel pickup & drop-off", "Food & drinks"],
    timeline: [
      { label: "Boat Tour Starts:", value: "from the Eiffel Tower" },
      { label: "", value: "Les Invalides" },
      { label: "", value: "Musée d'Orsay" },
      { label: "", value: "Île de la Cité" },
      { label: "", value: "Notre-Dame Cathedral" },
      { label: "", value: "Louvre Museum" },
      { label: "", value: "Grand Palais" },
      { label: "Continue with:", value: "Eiffel Tower 2nd floor entry" }
    ],
    additionalInfo: {
      yes: ["Near public transportation", "Most travelers can participate", "This tour will have a maximum of 30 travelers"],
      no: ["Not wheelchair accessible", "Not Stroller accessible", "No service animals allowed"]
    }
  },

  "lunch-cruise": {
    id: 42,
    slug: "lunch-cruise",
    title: "Paris: Lunch Cruise",
    short: "Paris: Lunch Cruise",
    categories: ["seine", "home"],
    badges: ["Free Cancellation"],
    rating: 4.7,
    reviews: 909,
    price: 68.0,
    oldPrice: 79.0,
    duration: "2 hours",
    location: "Paris",
    mapAddress: "Port de la Bourdonnais, 75007 Paris",
    mapEmbed:
      "https://www.google.com/maps?q=Port%20de%20la%20Bourdonnais%20Paris&output=embed",
    images: [
      "assets/images/seine/lunch-cruise.webp",
      "assets/images/seine/service.webp",
      "assets/images/seine/desserts.webp",
      "assets/images/seine/seine-1.jpg",
      "assets/images/seine/cruise-1.webp"
    ],
    features: ["Free Cancellation", "Instant Confirm", "Mobile Ticket", "Flexible Hours", "COVID-19 precautions"],
    overview: [
      "A Seine River cruise is not to be missed during a stay in Paris! Float past attractions such as the Eiffel Tower and Notre-Dame Cathedral while you are enjoying your delicious lunch. All come served with live musicians, the best of French hospitality, and of course, those amazing city views.",
      "It's an experience you don't want to miss out!"
    ],
    highlights: [
      "There are three menus to choose from on your cruise.",
      "Enjoy live entertainment and a welcome glass of Champagne.",
      "Dock back at your starting point with your eyes full of wonder and your belly full of delicious food and drinks.",
      "In a magical setting, enjoy the calm of the waves and the grandiose spectacle of the capital."
    ],
    included: ["3-course French lunch", "Welcome glass of champagne", "Live music", "Audio commentary"],
    notIncluded: ["Hotel pickup & drop-off", "Extra drinks"],
    timeline: [
      { label: "Boat Tour Starts:", value: "from the Eiffel Tower" },
      { label: "", value: "Les Invalides" },
      { label: "", value: "Musée d'Orsay" },
      { label: "", value: "Île de la Cité" },
      { label: "", value: "Notre-Dame Cathedral" },
      { label: "", value: "Hôtel de Ville" },
      { label: "", value: "Louvre Museum" },
      { label: "", value: "Place de la Concorde" },
      { label: "", value: "Grand Palais" },
      { label: "Get Back to the:", value: "Eiffel Tower where the program starts" }
    ],
    additionalInfo: {
      yes: ["Service animals allowed", "Near public transportation", "Most travelers can participate", "Stroller accessible", "Maximum of 30 travelers"],
      no: ["Not wheelchair accessible"]
    }
  },

  "dinner-cruise-830pm": {
    id: 44,
    slug: "dinner-cruise-830pm",
    title: "Paris: Boat 3-Course Dinner Cruise at 8:30pm",
    short: "Paris: Dinner Cruise",
    categories: ["seine"],
    badges: ["Free Cancellation"],
    rating: 4.6,
    reviews: 245,
    price: 115.0,
    oldPrice: 135.0,
    duration: "2.5 hours",
    location: "Paris",
    mapAddress: "Port de la Bourdonnais, 75007 Paris",
    mapEmbed:
      "https://www.google.com/maps?q=Port%20de%20la%20Bourdonnais%20Paris&output=embed",
    images: [
      "assets/images/seine/dinner-cruise.webp",
      "assets/images/seine/dinner-cruise-2.webp",
      "assets/images/seine/sunset-cruise.webp",
      "assets/images/seine/conciergerie.webp",
      "assets/images/seine/desserts.webp"
    ],
    features: ["Free Cancellation", "Instant Confirm", "Mobile Ticket", "Flexible Hours", "COVID-19 precautions"],
    overview: [
      "Enhance your Paris sightseeing experience on a Bateaux Parisiens Seine River cruise, including dinner and live music. Enjoy a wonderful view through floor-to-ceiling windows and pass world-famous Paris monuments as they begin to illuminate come sunset. Live French music and dishes inspired by classic French cuisine create an unforgettable atmosphere."
    ],
    highlights: [
      "Discover the full splendor of a panoramic view aboard an all-glass boat.",
      "As you cruise along the River Seine, gaze in wonder at the beauty of the banks.",
      "Our Chef offers traditional French cuisine, elegant and refined, freshly prepared on board each day using seasonal produce."
    ],
    included: ["3-course French dinner", "Welcome champagne", "Live music", "Audio commentary"],
    notIncluded: ["Hotel pickup & drop-off", "Premium wines"],
    timeline: [
      { label: "Boat Tour Starts:", value: "from the Eiffel Tower" },
      { label: "", value: "Les Invalides" },
      { label: "", value: "Musée d'Orsay" },
      { label: "", value: "Île de la Cité" },
      { label: "", value: "Notre-Dame Cathedral" },
      { label: "", value: "Hôtel de Ville" },
      { label: "", value: "Louvre Museum" },
      { label: "", value: "Place de la Concorde" },
      { label: "", value: "Grand Palais" },
      { label: "Get Back to the:", value: "Eiffel Tower where the program starts" }
    ],
    additionalInfo: {
      yes: ["Service animals allowed", "Near public transportation", "Infants must sit on laps", "Most travelers can participate", "Stroller accessible"],
      no: ["Not wheelchair accessible"]
    }
  },

  "boat-louvre-combo": {
    id: 46,
    slug: "boat-louvre-combo",
    title: "Paris: 1-Hour Boat Tour + Louvre Museum Entry (COMBO Tickets)",
    short: "Boat + Louvre COMBO",
    categories: ["seine", "louvre"],
    badges: ["Combo Tickets"],
    rating: 4.4,
    reviews: 812,
    price: 45.9,
    oldPrice: 49.9,
    duration: "Half day",
    location: "Paris",
    mapAddress: "Louvre Museum, Rue de Rivoli, 75001 Paris",
    mapEmbed:
      "https://www.google.com/maps?q=Louvre%20Museum%20Paris&output=embed",
    images: [
      "assets/images/seine/cruise-1.webp",
      "assets/images/louvre/mona-lisa.webp",
      "assets/images/louvre/louvre-pyramid.webp",
      "assets/images/seine/seine-eiffel.jpg",
      "assets/images/louvre/louvre-art.webp"
    ],
    features: ["Free Cancellation", "Instant Confirm", "Mobile Ticket", "Flexible Hours"],
    overview: [
      "Combine the most iconic experience in Paris in one ticket! Glide along the Seine on a 1-hour Bateaux Parisiens cruise admiring the Eiffel Tower, Notre-Dame, Louvre Museum and bridges of the city. Then visit the Louvre Museum to discover the Mona Lisa, the Venus de Milo and thousands of other masterpieces."
    ],
    contents: [
      "Paris: Bateaux Parisiens 1-hour Sightseeing Cruise – Entry Tickets",
      "Louvre Museum – Entry Tickets"
    ],
    included: ["1-Hour Sightseeing Cruise with Audioguide", "Skip-the-line Louvre Museum entry", "Full day Louvre access", "Mobile ticket"],
    notIncluded: ["Hotel pickup & drop-off", "Food & drinks", "Guided tour inside Louvre"],
    timeline: [
      { label: "Start:", value: "Bateaux Parisiens cruise from Eiffel Tower" },
      { label: "Continue:", value: "Skip-the-line entry into the Louvre Museum" }
    ],
    additionalInfo: {
      yes: ["Near public transportation", "Most travelers can participate"],
      no: ["Not wheelchair accessible", "Service animals not allowed"]
    }
  },

  "louvre-museum-entry": {
    id: 48,
    slug: "louvre-museum-entry",
    title: "Louvre Museum – Entry Tickets",
    short: "Louvre Museum – Entry",
    categories: ["louvre", "home"],
    badges: ["Highly Recommended"],
    rating: 4.5,
    reviews: 2624,
    price: 39.9,
    oldPrice: 48.9,
    duration: "Full day",
    location: "Paris",
    mapAddress: "Louvre Museum, Rue de Rivoli, 75001 Paris",
    mapEmbed:
      "https://www.google.com/maps?q=Louvre%20Museum%20Paris&output=embed",
    images: [
      "assets/images/louvre/mona-lisa.webp",
      "assets/images/louvre/louvre-pyramid.webp",
      "assets/images/louvre/louvre-art.webp",
      "assets/images/louvre/louvre-statue.webp",
      "assets/images/louvre/louvre-3.webp",
      "assets/images/louvre/louvre-gallery.jpg"
    ],
    features: ["Free Cancellation", "Full Day Ticket", "Instant Confirm", "Mobile Ticket"],
    overview: [
      "Explore the world-famous Louvre Museum in Paris.",
      "See the world's most famous painting, the Mona Lisa and Venus de Milo statue live. See thousands of other art paintings, sculptures and historical artifacts. Save valuable time and money with prepaid online tickets. Skip the queue is included. You can go inside the great Louvre Pyramid, Skip-The-Line inside and go directly to the museum."
    ],
    included: [
      "See world famous arts like the Mona Lisa and the Venus De Milo",
      "Explore this world famous landmark from the inside with its exhibited 40,000 objects",
      "Skip-The-Line at the cashiers, where you can save 1-2 hours",
      "Full day ticket to Louvre Museum"
    ],
    notIncluded: ["Hotel pickup & drop-off", "Food & drinks", "Audio guide (available in audioguide ticket)"],
    timeline: [
      { label: "Meeting point:", value: "Louvre Museum Pyramid entrance" },
      { label: "Explore:", value: "all wings & departments at your own pace" },
      { label: "Highlights:", value: "Mona Lisa, Venus de Milo, Winged Victory" }
    ],
    additionalInfo: {
      yes: ["Most travelers can participate", "Near public transportation", "In case of last minute booking, please expect your ticket in 15-30 minutes"],
      no: ["Not wheelchair accessible", "Not Stroller accessible", "Service animals not allowed"]
    }
  },

  "louvre-audioguide": {
    id: 50,
    slug: "louvre-audioguide",
    title: "Louvre Museum with Audioguide – Entry Tickets",
    short: "Louvre + Audioguide",
    categories: ["louvre"],
    badges: ["Highly Recommended"],
    rating: 4.5,
    reviews: 1331,
    price: 49.9,
    oldPrice: 55.0,
    duration: "Full day",
    location: "Paris",
    mapAddress: "Louvre Museum, Rue de Rivoli, 75001 Paris",
    mapEmbed:
      "https://www.google.com/maps?q=Louvre%20Museum%20Paris&output=embed",
    images: [
      "assets/images/louvre/louvre-pyramid.webp",
      "assets/images/louvre/mona-lisa.webp",
      "assets/images/louvre/louvre-hall.webp",
      "assets/images/louvre/louvre-interior.webp",
      "assets/images/louvre/louvre-night.jpg"
    ],
    features: ["Free Cancellation", "Full Day Ticket", "Instant Confirm", "Mobile Ticket"],
    overview: [
      "Explore the world-famous Louvre Museum in Paris.",
      "See the world's most famous painting, the Mona Lisa and Venus de Milo statue live. See thousands of other art paintings, sculptures and historical artefacts. Save valuable time and money with prepaid online tickets. Skip the queue is included. You can go inside the great Louvre Pyramid, Skip-The-Line inside and go directly to the museum."
    ],
    included: [
      "AudioGuide in English, German, French, Spanish, Italian",
      "See world famous arts like the Mona Lisa and the Venus De Milo",
      "Explore this world famous landmark from the inside with its exhibited 40,000 objects",
      "Skip-The-Line at the cashiers, where you can save 1-2 hours",
      "Full day ticket to Louvre Museum"
    ],
    notIncluded: ["Hotel pickup & drop-off", "Food & drinks"],
    timeline: [
      { label: "Meeting point:", value: "Louvre Museum Pyramid entrance" },
      { label: "Audio guide:", value: "available in 5 languages at the desk" },
      { label: "Highlights:", value: "Mona Lisa, Venus de Milo, Winged Victory" }
    ],
    additionalInfo: {
      yes: ["Most travelers can participate", "Near public transportation"],
      no: ["Not wheelchair accessible", "Not Stroller accessible", "Service animals not allowed"]
    }
  },

  "triple-combo": {
    id: 52,
    slug: "triple-combo",
    title: "Paris: 1-Hour Boat Tour + Eiffel Tower Entry + Louvre Museum Entry (Combo Tickets)",
    short: "Boat + Eiffel + Louvre Combo",
    categories: ["seine", "louvre", "eiffel", "home"],
    badges: ["Combo Tickets", "Top Pick"],
    rating: 4.6,
    reviews: 1258,
    price: 62.9,
    oldPrice: 69.9,
    duration: "Full day",
    location: "Paris",
    mapAddress: "Louvre Museum, Rue de Rivoli, 75001 Paris",
    mapEmbed:
      "https://www.google.com/maps?q=Louvre%20Museum%20Paris&output=embed",
    images: [
      "assets/images/louvre/louvre-hall.webp",
      "assets/images/seine/cruise-2.webp",
      "assets/images/eiffel/eiffel-day.jpg",
      "assets/images/louvre/mona-lisa.webp",
      "assets/images/louvre/louvre-pyramid.webp"
    ],
    features: ["Free Cancellation", "Instant Confirm", "Mobile Ticket", "Flexible Hours", "COVID-19 precautions"],
    overview: [
      "With this combined ticket, explore Paris's most popular attractions. Visit the Louvre Museum, the 2nd floor of Eiffel Tower and take a Seine River cruise."
    ],
    contents: [
      "Paris: Bateaux Parisiens 1-hour Sightseeing Cruise – Entry Tickets",
      "Louvre Museum – Entry Tickets",
      "Paris: Eiffel Tower – Entry Ticket Second Floor"
    ],
    included: [
      "1-Hour Sightseeing Cruise with Audioguide",
      "Access the Eiffel Tower 2nd floor by stairs",
      "Full day ticket to Louvre Museum",
      "Skip-The-Line at the Louvre cashiers"
    ],
    notIncluded: ["Hotel pickup & drop-off", "Food & drinks"],
    timeline: [
      { label: "Start:", value: "Bateaux Parisiens cruise from Eiffel Tower" },
      { label: "Continue:", value: "Eiffel Tower 2nd floor entry" },
      { label: "Then:", value: "Skip-the-line entry to the Louvre Museum" }
    ],
    additionalInfo: {
      yes: ["Near public transportation", "Most travelers can participate"],
      no: ["Not wheelchair accessible", "Not Stroller accessible"]
    }
  }
};

/* Pricing per guest category (used by booking system) */
window.GUEST_TYPES = [
  { id: "adult", name: "Adult", meta: "25-99", min: 0, max: 30, multiplier: 1.0 },
  { id: "youth", name: "Youth", meta: "12-24", min: 0, max: 30, multiplier: 0.80 },
  { id: "child", name: "Child", meta: "4-11", min: 0, max: 30, multiplier: 0.24 },
  { id: "infant", name: "Infant", meta: "0-3", min: 0, max: 30, multiplier: 0.0 }
];

/* Star rendering helper */
window.starsHTML = function (rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let html = "";
  for (let i = 0; i < full; i++) html += "★";
  if (half) html += "☆";
  for (let i = 0; i < 5 - full - (half ? 1 : 0); i++) html += "<span style='opacity:0.3'>★</span>";
  return html;
};
