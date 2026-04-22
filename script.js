/* ==========================================================
   WANDERLUST — Virtual Travel Experience
   Features: destinations, budget planner, localStorage, My Trips
   ========================================================== */

// ==================== DESTINATION DATA ====================
const destinations = {
  paris: {
    name: "Paris", country: "France",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900&q=80",
    description: "Paris, the City of Light, enchants visitors with iconic landmarks, world-class museums, and romantic atmosphere. From the Eiffel Tower to the Louvre, every corner tells a story of elegance and culture.",
    facts: [
      "The Eiffel Tower was meant to be temporary and was almost demolished in 1909.",
      "Paris has over 470 parks and gardens — more green space than any other European capital.",
      "It would take 100 days to see every piece at the Louvre spending 30 seconds on each."
    ],
    videoId: "AQ6GmpMu5L4", mapQuery: "Paris,France"
  },
  newyork: {
    name: "New York", country: "United States",
    image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=900&q=80",
    description: "New York City pulses with energy from Times Square's neon glow to Central Park's tranquil paths. A melting pot of cultures, cuisines, and creativity unlike anywhere else on Earth.",
    facts: [
      "NYC's subway has 472 stations — the most of any transit system worldwide.",
      "Central Park is larger than the entire country of Monaco.",
      "Over 800 languages are spoken in NYC, making it the most linguistically diverse city."
    ],
    videoId: "MtCwtKABx5E", mapQuery: "New+York,USA"
  },
  tokyo: {
    name: "Tokyo", country: "Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=80",
    description: "Tokyo blends ultramodern innovation with deep tradition. Neon-lit skyscrapers tower above ancient temples, while street markets sit alongside Michelin-starred restaurants.",
    facts: [
      "Shibuya Crossing sees up to 3,000 people crossing at once — the world's busiest.",
      "Tokyo has more Michelin-starred restaurants than any other city worldwide.",
      "There is one vending machine for every 23 people in Tokyo."
    ],
    videoId: "31Ayo6V_DJk", mapQuery: "Tokyo,Japan"
  },
  dubai: {
    name: "Dubai", country: "United Arab Emirates",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=80",
    description: "Dubai is a dazzling oasis of luxury rising from the Arabian desert. Home to the world's tallest building and man-made islands, it redefines what's possible.",
    facts: [
      "Burj Khalifa residents on upper floors see sunset two minutes later than ground level.",
      "Dubai has no income tax, making it a top destination for international business.",
      "The Palm Jumeirah added 56 km of coastline — entirely man-made."
    ],
    videoId: "CHPvJhsMVAo", mapQuery: "Dubai,UAE"
  }
};

// ==================== BUDGET DATA ====================
const budgetData = {
  low: {
    label: "Backpacker (Low)", dailyRate: 80,
    includes: [
      { icon: "🏨", title: "Hostel / 2-Star Hotel", desc: "Clean shared or private rooms" },
      { icon: "🚌", title: "Public Transport", desc: "Buses, metro, and trains" },
      { icon: "🍜", title: "Street Food & Cafés", desc: "Authentic local eats on a budget" },
      { icon: "🎒", title: "Free Walking Tours", desc: "Self-guided & free city tours" }
    ]
  },
  medium: {
    label: "Comfort (Medium)", dailyRate: 200,
    includes: [
      { icon: "🏩", title: "3–4 Star Hotel", desc: "Comfortable rooms with amenities" },
      { icon: "✈️", title: "Economy Flights", desc: "Round-trip economy class tickets" },
      { icon: "🍽️", title: "Restaurants & Bistros", desc: "Quality dining experiences" },
      { icon: "🎫", title: "Guided Tours & Museums", desc: "Skip-the-line access included" }
    ]
  },
  luxury: {
    label: "Luxury (Premium)", dailyRate: 500,
    includes: [
      { icon: "🏰", title: "5-Star Luxury Resort", desc: "Suite with premium views & spa" },
      { icon: "🛩️", title: "Business/First Class", desc: "Premium flights with lounge access" },
      { icon: "👨‍🍳", title: "Fine Dining & Private Chef", desc: "Michelin-star & private experiences" },
      { icon: "🚁", title: "VIP Experiences", desc: "Helicopter tours, yacht trips, and more" }
    ]
  }
};

// ==================== DOM ELEMENTS ====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const navbar = $("#navbar");
const navToggle = $("#nav-toggle");
const navMenu = $("#nav-menu");
const navLinks = $$(".nav-link");
const destCards = $$(".dest-card");
const loadingOverlay = $("#loading-overlay");

// Detail elements
const detailSection = $("#destination-detail");
const detailImage = $("#detail-image");
const detailCountry = $("#detail-country");
const detailName = $("#detail-name");
const detailDesc = $("#detail-desc");
const detailFacts = $("#detail-facts");

// Video & Map
const videoSection = $("#video-section");
const destVideo = $("#dest-video");
const videoDestName = $("#video-dest-name");
const mapSection = $("#map-section");
const destMap = $("#dest-map");
const mapDestName = $("#map-dest-name");

// Planner steps
const stepBudget = $("#step-budget");
const stepIncludes = $("#step-includes");
const stepForm = $("#step-form");
const stepConfirm = $("#step-confirm");
const includesGrid = $("#includes-grid");
const budgetDisplay = $("#budget-display");
const tripForm = $("#trip-form");
const destinationSelect = $("#destination-select");
const confirmDetails = $("#confirm-details");

// Price elements
const priceDaily = $("#price-daily");
const priceDays = $("#price-days");
const priceTotal = $("#price-total");

// My Trips
const tripsContainer = $("#trips-container");
const noTrips = $("#no-trips");

// State
let currentDest = null;
let selectedBudget = null;

// ==================== NAVBAR ====================
// Scroll effect
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Mobile toggle
navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navMenu.classList.toggle("open");
});

// Nav link clicks
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navMenu.classList.remove("open");
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// ==================== DESTINATION LOADING ====================
// Card clicks
destCards.forEach((card) => {
  card.addEventListener("click", () => loadDestination(card.dataset.destination));
});

// Footer dest links
$$(".footer-dest").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    loadDestination(link.dataset.destination);
  });
});

// Main load function — updates detail, video, map, and form
function loadDestination(key) {
  const d = destinations[key];
  if (!d) return;
  currentDest = key;

  // Show spinner
  loadingOverlay.classList.remove("hidden");

  setTimeout(() => {
    // Detail
    detailImage.src = d.image;
    detailImage.alt = `${d.name}, ${d.country}`;
    detailCountry.textContent = d.country;
    detailName.textContent = d.name;
    detailDesc.textContent = d.description;
    detailFacts.innerHTML = "";
    d.facts.forEach((f) => {
      const li = document.createElement("li");
      li.textContent = f;
      detailFacts.appendChild(li);
    });

    // Video & Map
    destVideo.src = `https://www.youtube.com/embed/${d.videoId}?rel=0`;
    videoDestName.textContent = d.name;
    destMap.src = `https://maps.google.com/maps?q=${d.mapQuery}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
    mapDestName.textContent = d.name;

    // Auto-fill form
    destinationSelect.value = d.name;

    // Highlight active card
    destCards.forEach((c) => c.classList.remove("active-card"));
    document.getElementById(`card-${key}`)?.classList.add("active-card");

    // Show sections
    [detailSection, videoSection, mapSection].forEach((s) => s.classList.remove("hidden-section"));

    // Restart fade animation
    detailSection.classList.remove("fade-in-up");
    void detailSection.offsetWidth;
    detailSection.classList.add("fade-in-up");

    loadingOverlay.classList.add("hidden");
    detailSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 600);
}

// Explore More button
$("#explore-more-btn").addEventListener("click", () => {
  videoSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ==================== BUDGET SELECTION (Step 1 → 2) ====================
$$(".budget-card").forEach((card) => {
  card.addEventListener("click", () => {
    selectedBudget = card.dataset.budget;
    const data = budgetData[selectedBudget];

    // Highlight selected card
    $$(".budget-card").forEach((c) => c.classList.remove("selected"));
    card.classList.add("selected");

    // Build includes grid
    includesGrid.innerHTML = "";
    data.includes.forEach((item) => {
      const div = document.createElement("div");
      div.className = "include-item";
      div.innerHTML = `<span class="include-icon">${item.icon}</span><div><h5>${item.title}</h5><p>${item.desc}</p></div>`;
      includesGrid.appendChild(div);
    });

    // Update budget display in form
    budgetDisplay.value = data.label;

    // Show step 2
    stepIncludes.classList.remove("hidden-section");
    stepIncludes.classList.remove("fade-in-up");
    void stepIncludes.offsetWidth;
    stepIncludes.classList.add("fade-in-up");
    stepIncludes.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Step 2 → Step 3 (form)
$("#btn-to-form").addEventListener("click", () => {
  stepForm.classList.remove("hidden-section");
  stepForm.classList.remove("fade-in-up");
  void stepForm.offsetWidth;
  stepForm.classList.add("fade-in-up");
  stepForm.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ==================== LIVE PRICE CALCULATION ====================
// Recalculate whenever dates change
function updatePrice() {
  if (!selectedBudget) return;
  const start = $("#start-date").value;
  const end = $("#end-date").value;
  const rate = budgetData[selectedBudget].dailyRate;

  priceDaily.textContent = `$${rate}`;

  if (start && end) {
    const days = Math.ceil((new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24));
    if (days > 0) {
      priceDays.textContent = days;
      priceTotal.textContent = `$${(rate * days).toLocaleString()}`;
    } else {
      priceDays.textContent = "0";
      priceTotal.textContent = "$0";
    }
  } else {
    priceDays.textContent = "0";
    priceTotal.textContent = "$0";
  }
}

$("#start-date").addEventListener("change", updatePrice);
$("#end-date").addEventListener("change", updatePrice);

// ==================== FORM SUBMISSION ====================
tripForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = $("#traveler-name").value.trim();
  const dest = destinationSelect.value;
  const start = $("#start-date").value;
  const end = $("#end-date").value;

  if (!name || !dest || !start || !end || !selectedBudget) {
    alert("Please complete all fields and select a budget.");
    return;
  }

  const days = Math.ceil((new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24));
  if (days <= 0) { alert("End date must be after start date."); return; }

  const rate = budgetData[selectedBudget].dailyRate;
  const total = rate * days;
  const opts = { year: "numeric", month: "long", day: "numeric" };
  const fmtStart = new Date(start).toLocaleDateString("en-US", opts);
  const fmtEnd = new Date(end).toLocaleDateString("en-US", opts);

  // Build confirmation card
  confirmDetails.innerHTML = `
    <div class="confirm-row"><span>Traveler</span><span>${name}</span></div>
    <div class="confirm-row"><span>Destination</span><span>${dest}</span></div>
    <div class="confirm-row"><span>Budget</span><span>${budgetData[selectedBudget].label}</span></div>
    <div class="confirm-row"><span>Dates</span><span>${fmtStart} — ${fmtEnd}</span></div>
    <div class="confirm-row"><span>Duration</span><span>${days} days</span></div>
    <div class="confirm-row total-row"><span>Total Cost</span><span>$${total.toLocaleString()}</span></div>
  `;

  // Save to localStorage
  const trip = { id: Date.now(), name, dest, budget: budgetData[selectedBudget].label, start: fmtStart, end: fmtEnd, days, total: `$${total.toLocaleString()}` };
  const trips = JSON.parse(localStorage.getItem("wanderlust_trips") || "[]");
  trips.push(trip);
  localStorage.setItem("wanderlust_trips", JSON.stringify(trips));

  // Show confirmation, hide other steps
  [stepBudget, stepIncludes, stepForm].forEach((s) => s.classList.add("hidden-section"));
  stepConfirm.classList.remove("hidden-section");
  stepConfirm.classList.remove("fade-in-up");
  void stepConfirm.offsetWidth;
  stepConfirm.classList.add("fade-in-up");
  stepConfirm.scrollIntoView({ behavior: "smooth", block: "start" });

  // Refresh My Trips
  renderTrips();
});

// ==================== NEW TRIP BUTTON ====================
$("#new-trip-btn").addEventListener("click", () => {
  // Reset everything
  tripForm.reset();
  selectedBudget = null;
  $$(".budget-card").forEach((c) => c.classList.remove("selected"));
  budgetDisplay.value = "";
  priceDaily.textContent = "$0";
  priceDays.textContent = "0";
  priceTotal.textContent = "$0";

  // Show step 1, hide others
  stepConfirm.classList.add("hidden-section");
  stepIncludes.classList.add("hidden-section");
  stepForm.classList.add("hidden-section");
  stepBudget.classList.remove("hidden-section");
  stepBudget.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ==================== MY TRIPS — RENDER & DELETE ====================
function renderTrips() {
  const trips = JSON.parse(localStorage.getItem("wanderlust_trips") || "[]");

  // Clear existing cards (keep no-trips div)
  tripsContainer.querySelectorAll(".trip-card").forEach((c) => c.remove());

  if (trips.length === 0) {
    noTrips.classList.remove("hidden");
    return;
  }

  noTrips.classList.add("hidden");

  trips.forEach((t) => {
    const card = document.createElement("div");
    card.className = "trip-card";
    card.dataset.id = t.id;
    card.innerHTML = `
      <div class="trip-card-header">
        <h4>${t.dest}</h4>
        <span class="trip-badge">${t.budget}</span>
      </div>
      <div class="trip-card-body">
        <div class="trip-row"><span>Traveler</span><span>${t.name}</span></div>
        <div class="trip-row"><span>Dates</span><span>${t.start} — ${t.end}</span></div>
        <div class="trip-row"><span>Duration</span><span>${t.days} days</span></div>
        <div class="trip-row"><span>Total Cost</span><span>${t.total}</span></div>
      </div>
      <button class="delete-trip-btn" data-id="${t.id}">🗑️ Delete Trip</button>
    `;
    tripsContainer.appendChild(card);
  });

  // Attach delete handlers
  $$(".delete-trip-btn").forEach((btn) => {
    btn.addEventListener("click", () => deleteTrip(btn.dataset.id));
  });
}

function deleteTrip(id) {
  // Animate removal
  const card = tripsContainer.querySelector(`.trip-card[data-id="${id}"]`);
  if (card) {
    card.classList.add("removing");
    card.addEventListener("animationend", () => {
      // Remove from localStorage
      let trips = JSON.parse(localStorage.getItem("wanderlust_trips") || "[]");
      trips = trips.filter((t) => String(t.id) !== String(id));
      localStorage.setItem("wanderlust_trips", JSON.stringify(trips));
      card.remove();

      // Show empty state if needed
      if (trips.length === 0) noTrips.classList.remove("hidden");
    });
  }
}

// ==================== SCROLL REVEAL ====================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("fade-in-up");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

$$(".dest-card, .section-header, .budget-card").forEach((el) => {
  el.style.opacity = "0";
  el.style.animation = "none";
  revealObserver.observe(el);
});

// Inject opacity override for animated elements
const s = document.createElement("style");
s.textContent = ".fade-in-up{opacity:1!important}";
document.head.appendChild(s);

// ==================== ACTIVE NAV ON SCROLL ====================
const allSections = $$("section[id]");
window.addEventListener("scroll", () => {
  let cur = "";
  allSections.forEach((sec) => { if (window.scrollY >= sec.offsetTop - 120) cur = sec.id; });
  navLinks.forEach((l) => {
    l.classList.remove("active");
    if (l.getAttribute("href").substring(1) === cur) l.classList.add("active");
  });
});

// ==================== INIT ====================
// Load saved trips on page load
renderTrips();
