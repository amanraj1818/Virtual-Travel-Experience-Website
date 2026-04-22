# ✈️ Wanderlust — Virtual Travel Experience Website

[![Live Demo](https://img.shields.io/badge/Demo-Live_Site-brightgreen?style=for-the-badge)](https://amanraj1818.github.io/Virtual-Travel-Experience-Website/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A stunning, fully interactive virtual travel experience website built with **pure HTML, CSS, and JavaScript**. Explore destinations, watch travel videos, navigate maps, plan trips with smart budgeting, and save itineraries with localStorage — all from your browser.

---

## 🌟 Features

### 🎨 Design & UI
- Modern dark theme with purple gradient accents
- Full-screen hero section with animated background
- Glassmorphism effects, shadows, and rounded corners
- Smooth fade-in animations and scroll reveal effects
- Fully responsive — desktop, tablet, and mobile
- Google Fonts (Inter + Playfair Display) typography

### 🧭 Navigation
- Fixed navbar: Home, Explore, Plan Trip, My Trips
- Mobile hamburger menu with slide-in animation
- Active link highlighting on scroll

### 🗺️ Explore 4 Destinations
| Destination | Country |
|-------------|---------|
| 🇫🇷 Paris | France |
| 🇺🇸 New York | United States |
| 🇯🇵 Tokyo | Japan |
| 🇦🇪 Dubai | United Arab Emirates |

Each card features hover zoom, overlay effect, and click-to-explore.

### 📋 Dynamic Content
- Large hero image per destination
- Detailed description + 3 fun facts
- All data stored in JavaScript objects

### 🎬 Video & Map
- YouTube travel videos update per destination
- Google Maps iframe changes dynamically

### 💰 Advanced Trip Planner (5-Step Wizard)

| Step | Feature |
|------|---------|
| **Step 1** | Choose budget: Backpacker ($80/day), Comfort ($200/day), Luxury ($500/day) |
| **Step 2** | View what's included: Hotel, Transport, Food, Activities |
| **Step 3** | Fill trip form: Name, Destination (auto-filled), Travel Dates, Budget |
| **Step 4** | Live price calculation based on budget × number of days |
| **Step 5** | Styled confirmation card with full trip summary |

### 💾 Data Persistence
- All trips saved to **localStorage**
- Data survives page refreshes and browser restarts

### 📁 My Trips Section
- Displays all saved trips as styled cards
- Each card shows: name, destination, budget, dates, duration, total cost
- Delete button with smooth fade-out animation
- Empty state shown when no trips exist

### ✨ Animations & Effects
- Loading spinner overlay when switching destinations
- Fade-in-up scroll reveal for cards and sections
- Card hover zoom with purple overlay
- Button hover with glow effects
- Bounce animation on "Explore More" button
- Scroll indicator on hero section
- Fade-out animation on trip deletion

---

## 📁 Project Structure

```
web PRO/
├── index.html       # HTML structure (all sections)
├── style.css        # Dark theme styling + responsive
├── script.js        # Interactivity, data, localStorage
└── README.md        # Documentation (this file)
```

---

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Edge, Safari)
- No server, build tools, or dependencies required

### Run the Project

1. **Clone or download** this repository
2. **Open `index.html`** in your browser (double-click or use Live Server)
3. **That's it!** Everything runs in the browser

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic page structure |
| **CSS3** | Styling, animations, responsive layout |
| **Vanilla JS** | DOM manipulation, events, localStorage |
| **Google Fonts** | Inter & Playfair Display |
| **Unsplash** | High-quality destination images |
| **YouTube** | Embedded travel videos |
| **Google Maps** | Interactive map embeds |

---

## 📱 Responsive Breakpoints

| Screen Size | Layout |
|-------------|--------|
| **Desktop** (993px+) | 4-column cards, side-by-side layouts |
| **Tablet** (769–992px) | 2-column cards, stacked sections |
| **Mobile** (≤768px) | Single column, hamburger menu |

---

## 🧩 How to Add a New Destination

1. Add entry to `destinations` object in `script.js`
2. Add a card in `index.html` inside `.cards-grid`
3. Add an option to the destination `<select>` dropdown

---

## 📄 License

This project is open source under the [MIT License](LICENSE).

## 💡 Credits

- **Images**: [Unsplash](https://unsplash.com)
- **Fonts**: [Google Fonts](https://fonts.google.com)
- **Maps**: [Google Maps Embed API](https://developers.google.com/maps)
- **Videos**: [YouTube](https://youtube.com)

---

## 👨‍💻 Author

**Aman Raj**
- **GitHub:** [@amanraj1818](https://github.com/amanraj1818)
- **Repository:** [Virtual-Travel-Experience-Website](https://github.com/amanraj1818/Virtual-Travel-Experience-Website)

---

<p align="center">
  Built with ❤️ for travelers everywhere<br/>
  <strong>⭐ Star this repo if you found it useful!</strong>
</p>
