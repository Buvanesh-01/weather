import React, { useState } from 'react';
import './MapSection.css';
import { getTranslation } from '../../utils/translations';

// API key for map tiles — same key as weatherApi.js
const API_KEY = 'YOUR_OPENWEATHER_API_KEY';

const MapSection = ({ lat, lon, language }) => {
  const [activeLayer, setActiveLayer] = useState('temp_new');
  const t = (key) => getTranslation(language, key);

  if (!lat || !lon) return null;

  const layers = [
    { id: 'temp_new', label: '🌡️ Temp', icon: '🌡️' },
    { id: 'clouds_new', label: '☁️ Clouds', icon: '☁️' },
    { id: 'precipitation_new', label: '🌧️ Rain', icon: '🌧️' },
    { id: 'wind_new', label: '💨 Wind', icon: '💨' },
    { id: 'pressure_new', label: '🔵 Pressure', icon: '🔵' }
  ];

  // Build OpenStreetMap + OWM overlay iframe URL
  const zoom = 8;
  const tileLayer = `https://tile.openweathermap.org/map/${activeLayer}/{z}/{x}/{y}.png?appid=${API_KEY}`;

  // We'll use a direct iframe embed with OpenStreetMap + OWM tiles
  const iframeSrc = `https://openweathermap.org/weathermap?basemap=map&cities=true&layer=${activeLayer}&lat=${lat}&lon=${lon}&zoom=${zoom}`;

  return (
    <div className="map-section glass-card">
      <div className="map-header">
        <h3 className="map-title">🗺️ {t('map')}</h3>
        <div className="map-layers">
          {layers.map(layer => (
            <button
              key={layer.id}
              className={`layer-btn ${activeLayer === layer.id ? 'active' : ''}`}
              onClick={() => setActiveLayer(layer.id)}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>

      <div className="map-container">
        <iframe
          title="Weather Map"
          src={iframeSrc}
          className="weather-map-iframe"
          loading="lazy"
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-popups"
        />
        <div className="map-overlay-coords">
          <span>📍 {lat.toFixed(4)}°N, {lon.toFixed(4)}°E</span>
        </div>
      </div>

      <p className="map-attribution">
        Weather layers provided by <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer">OpenWeatherMap</a>
        {' | '} Map tiles by <a href="https://www.openstreetmap.org" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>
      </p>
    </div>
  );
};

export default MapSection;
