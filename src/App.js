import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import SearchBar from './components/SearchBar/SearchBar';
import WeatherCard from './components/WeatherCard/WeatherCard';
import ForecastCard from './components/ForecastCard/ForecastCard';
import AQICard from './components/AQICard/AQICard';
import Charts from './components/Charts/Charts';
import MapSection from './components/MapSection/MapSection';
import Favorites from './components/Favorites/Favorites';
import Footer from './components/Footer/Footer';
import {
  getCurrentWeather,
  getForecast,
  getAirQuality,
  reverseGeocode,
  processDailyForecast,
  processHourlyForecast
} from './services/weatherApi';
import { getFromStorage, setToStorage, STORAGE_KEYS } from './utils/storage';

function App() {
  const [darkMode, setDarkMode] = useState(() => getFromStorage(STORAGE_KEYS.THEME, true));
  const [language, setLanguage] = useState(() => getFromStorage(STORAGE_KEYS.LANGUAGE, 'en'));
  const [currentLocation, setCurrentLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [hourly, setHourly] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toasts, setToasts] = useState([]);
  const [favorites, setFavorites] = useState(() => getFromStorage(STORAGE_KEYS.FAVORITES, []));

  // Apply dark/light mode to root element
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.remove('light-mode');
    } else {
      root.classList.add('light-mode');
    }
    setToStorage(STORAGE_KEYS.THEME, darkMode);
  }, [darkMode]);

  useEffect(() => {
    setToStorage(STORAGE_KEYS.LANGUAGE, language);
  }, [language]);

  // Toast helper
  const showToast = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  // Fetch all weather data for given coords
  const fetchWeatherData = useCallback(async (lat, lon, cityName = null) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData, aqiData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
        getAirQuality(lat, lon)
      ]);

      const locationName = cityName || weatherData.name || 'Unknown Location';
      setCurrentLocation({ lat, lon, name: locationName, country: weatherData.sys?.country });
      setWeather(weatherData);
      setForecast(processDailyForecast(forecastData.list));
      setHourly(processHourlyForecast(forecastData.list));
      setAqi(aqiData?.list?.[0] || null);
      setToStorage(STORAGE_KEYS.LAST_LOCATION, { lat, lon, name: locationName });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch weather data. Please check your API key.');
      showToast('Failed to fetch weather data', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // GPS auto-detect on startup
  useEffect(() => {
    const lastLoc = getFromStorage(STORAGE_KEYS.LAST_LOCATION);
    if (lastLoc) {
      fetchWeatherData(lastLoc.lat, lastLoc.lon, lastLoc.name);
      return;
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          try {
            const geoData = await reverseGeocode(latitude, longitude);
            const name = geoData[0]?.name || 'Your Location';
            fetchWeatherData(latitude, longitude, name);
            showToast('Location detected: ' + name, 'success');
          } catch {
            fetchWeatherData(latitude, longitude);
          }
        },
        () => {
          // Default to Mumbai if geolocation denied
          fetchWeatherData(19.0760, 72.8777, 'Mumbai');
        },
        { timeout: 8000 }
      );
    } else {
      fetchWeatherData(19.0760, 72.8777, 'Mumbai');
    }
  }, [fetchWeatherData, showToast]);

  const handleLocationSelect = (lat, lon, name) => {
    fetchWeatherData(lat, lon, name);
    setActiveTab('dashboard');
  };

  const handleFavoritesChange = (newFavs) => {
    setFavorites(newFavs);
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      {/* Background atmosphere */}
      <div className="app-bg">
        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
        <div className="bg-orb orb-3" />
      </div>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLocationSelect={handleLocationSelect}
        currentLocation={currentLocation}
      />

      <main className="app-main">
        <div className="container">

          {/* Search Bar */}
          <SearchBar
            onLocationSelect={handleLocationSelect}
            language={language}
            showToast={showToast}
          />

          {/* Loading State */}
          {loading && (
            <div className="loading-wrapper">
              <div className="loader-spinner" />
              <p className="loading-text">Fetching weather data…</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="error-card glass-card">
              <span className="error-icon">⚠️</span>
              <div>
                <h3>Something went wrong</h3>
                <p>{error}</p>
                <p className="error-hint">Make sure your OpenWeather API key is set in <code>src/services/weatherApi.js</code></p>
              </div>
            </div>
          )}

          {/* Main Dashboard */}
          {!loading && !error && weather && (
            <>
              {(activeTab === 'dashboard' || activeTab === 'home') && (
                <div className="dashboard-layout fade-in">
                  <WeatherCard
                    weather={weather}
                    language={language}
                    currentLocation={currentLocation}
                    favorites={favorites}
                    onFavoritesChange={handleFavoritesChange}
                    showToast={showToast}
                  />

                  <ForecastCard
                    hourly={hourly}
                    forecast={forecast}
                    language={language}
                  />

                  <div className="bottom-grid">
                    <AQICard aqi={aqi} language={language} />
                    <Charts
                      forecast={forecast}
                      hourly={hourly}
                      language={language}
                    />
                  </div>

                  <MapSection
                    lat={currentLocation?.lat}
                    lon={currentLocation?.lon}
                    language={language}
                  />
                </div>
              )}

              {activeTab === 'favorites' && (
                <Favorites
                  favorites={favorites}
                  onFavoritesChange={handleFavoritesChange}
                  onLocationSelect={handleLocationSelect}
                  language={language}
                  currentLocation={currentLocation}
                />
              )}

              {activeTab === 'settings' && (
                <div className="settings-page glass-card fade-in">
                  <h2 className="settings-title">⚙️ Settings</h2>
                  <div className="settings-grid">
                    <div className="settings-item">
                      <label>Theme</label>
                      <button
                        className={`toggle-btn ${darkMode ? 'active' : ''}`}
                        onClick={() => setDarkMode(!darkMode)}
                      >
                        {darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
                      </button>
                    </div>
                    <div className="settings-item">
                      <label>Language</label>
                      <select
                        value={language}
                        onChange={e => setLanguage(e.target.value)}
                        className="lang-select"
                      >
                        <option value="en">English</option>
                        <option value="hi">हिंदी</option>
                        <option value="ta">தமிழ்</option>
                        <option value="te">తెలుగు</option>
                        <option value="kn">ಕನ್ನಡ</option>
                        <option value="ml">മലയാളം</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Welcome State */}
          {!loading && !error && !weather && (
            <div className="welcome-state">
              <div className="welcome-icon">🌤️</div>
              <h2>WeatherSphere India</h2>
              <p>Search for any city, town, or village across India to get started</p>
            </div>
          )}
        </div>
      </main>

      <Footer language={language} />

      {/* Toast Container */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type}`}>
            <span>{t.type === 'success' ? '✅' : t.type === 'error' ? '❌' : 'ℹ️'}</span>
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
