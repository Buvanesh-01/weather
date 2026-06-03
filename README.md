<<<<<<< HEAD
# 🌐 WeatherSphere India

**A production-ready weather forecasting platform for all locations across India**

Built with React.js, powered by OpenWeatherMap API — AccuWeather-inspired design.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16+ (download from https://nodejs.org)
- **npm** v8+ (comes with Node.js)
- **OpenWeather API Key** (free at https://openweathermap.org/api)

---

## 🔑 Step 1: Get Your API Key

1. Visit: https://openweathermap.org/api
2. Click **"Sign Up"** and create a free account
3. Go to **"My API Keys"** in your dashboard
4. Copy your API key (looks like: `a1b2c3d4e5f6g7h8i9j0...`)
5. **Wait 10–30 minutes** for the key to activate after signup

---

## ⚙️ Step 2: Add Your API Key

Open the file: `src/services/weatherApi.js`

Find this line (line 8):
```
const API_KEY = 'YOUR_OPENWEATHER_API_KEY';
```

Replace with your actual key:
```
const API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
```

Also update the same key in: `src/components/MapSection/MapSection.js` (line 7)

---

## 💻 Step 3: Run in VS Code

```bash
# 1. Open this folder in VS Code
# 2. Open the VS Code terminal (Ctrl+` or View > Terminal)

# 3. Install dependencies
npm install

# 4. Start the development server
npm start

# App opens at: http://localhost:3000
```

---

## 🌑 Run in Eclipse (via Eclipse Wild Web Developer)

Eclipse does not natively run React apps, but you can run it using the **built-in terminal**:

### Setup Eclipse for React:
1. Install **Eclipse IDE for Web Developers** (includes Wild Web Developer)
2. Install **Node.js** on your machine
3. Open Eclipse → **File > Import > General > Existing Projects into Workspace**
4. Browse and select the `weather-india-app` folder
5. Open Eclipse terminal: **Window > Show View > Terminal**
6. In the terminal, navigate to the project:
   ```
   cd path/to/weather-india-app
   ```
7. Run:
   ```
   npm install
   npm start
   ```
8. The app will open at `http://localhost:3000` in your browser

### Eclipse Tips:
- Use **Window > Web Browser** to open `http://localhost:3000`
- Eclipse auto-highlights `.js`, `.css`, `.json` files with Wild Web Developer
- For full React support, install the **JavaScript and Web Developer Tools** plugin

---

## 📁 Project Structure

```
weather-india-app/
├── public/
│   ├── index.html          ← Main HTML file
│   └── manifest.json       ← PWA manifest
├── src/
│   ├── components/
│   │   ├── Navbar/         ← Navigation bar + theme/lang toggle
│   │   ├── SearchBar/      ← Search with autocomplete + voice
│   │   ├── WeatherCard/    ← Current weather dashboard
│   │   ├── ForecastCard/   ← Hourly + 7-day forecast
│   │   ├── AQICard/        ← Air quality dashboard
│   │   ├── Charts/         ← Chart.js weather analytics
│   │   ├── MapSection/     ← Interactive weather map
│   │   ├── Favorites/      ← Saved locations
│   │   └── Footer/         ← Footer
│   ├── services/
│   │   └── weatherApi.js   ← ⭐ ADD YOUR API KEY HERE
│   ├── utils/
│   │   ├── translations.js ← 6-language support
│   │   └── storage.js      ← Local storage helpers
│   ├── App.js              ← Main app component
│   ├── App.css             ← App-level styles
│   └── index.css           ← Global CSS variables + base styles
└── package.json
```

---

## ✨ Features

| Feature | Status |
|---|---|
| Current weather dashboard | ✅ |
| GPS auto-detection | ✅ |
| Smart search (all India locations) | ✅ |
| Voice search (Web Speech API) | ✅ |
| Hourly forecast (24h) | ✅ |
| 7-day forecast | ✅ |
| Air Quality Index (AQI) | ✅ |
| Pollutants (PM2.5, PM10, CO, NO₂, SO₂, O₃) | ✅ |
| Weather analytics charts | ✅ |
| Interactive weather map | ✅ |
| Map layers (temp, clouds, rain, wind) | ✅ |
| Favorites with local storage | ✅ |
| Dark / Light mode | ✅ |
| Multi-language (EN, HI, TA, TE, KN, ML) | ✅ |
| Responsive (mobile + tablet + desktop) | ✅ |
| PWA manifest | ✅ |
| Smooth animations | ✅ |

---

## 🌍 API Endpoints Used

| API | Description |
|---|---|
| `/data/2.5/weather` | Current weather |
| `/data/2.5/forecast` | 5-day / 3-hour forecast |
| `/data/2.5/air_pollution` | Air quality data |
| `/geo/1.0/direct` | Location search (geocoding) |
| `/geo/1.0/reverse` | Reverse geocoding |
| `tile.openweathermap.org/map` | Weather map tiles |

---

## 🛠️ Build for Production

```bash
npm run build
```
Output goes to the `build/` folder — ready to deploy anywhere.

---

## 🐛 Troubleshooting

**"Unable to fetch weather data"**
→ Check your API key in `src/services/weatherApi.js`
→ Wait 30 min after creating a new OpenWeather account

**"npm not recognized"**
→ Install Node.js from https://nodejs.org and restart your terminal

**Charts not showing**
→ Run `npm install chart.js react-chartjs-2` manually

**Map not loading**
→ The embedded map requires a valid API key and internet connection

---

## 📱 Supported Locations

WeatherSphere India supports **every geocodeable location in India** via the OpenWeather Geocoding API, including:
- All 28 states and 8 union territories
- All district headquarters
- Towns, tehsils, and villages
- Remote areas (Andaman, Lakshadweep, Ladakh)

---

## 🧑‍💻 Tech Stack

- **React 18** — UI framework
- **Axios** — HTTP client
- **Chart.js + react-chartjs-2** — Analytics charts
- **OpenWeatherMap API** — Weather data
- **Web Speech API** — Voice search
- **CSS3 Custom Properties** — Theming system
- **LocalStorage** — Favorites and preferences

---

*WeatherSphere India © 2024 | Powered by OpenWeatherMap*
=======
# weather
>>>>>>> 65687404fdd88844e109dbdf21696a12a4de8426
