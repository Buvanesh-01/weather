import React from 'react';
import './WeatherCard.css';
import {
  getWeatherIconUrl, getWindDirection,
  formatTime, getUVLabel, getVisibilityLabel
} from '../../services/weatherApi';
import { getTranslation } from '../../utils/translations';
import { addFavorite, removeFavorite, isFavorite } from '../../utils/storage';

const WeatherCard = ({
  weather, language, currentLocation,
  favorites, onFavoritesChange, showToast
}) => {
  if (!weather) return null;

  const t = (key) => getTranslation(language, key);
  const { main, wind, weather: conditions, sys, visibility, timezone } = weather;
  const condition = conditions?.[0];
  const uvLabel = getUVLabel(weather.uvi || 0);
  const isFav = currentLocation ? isFavorite(currentLocation.lat, currentLocation.lon) : false;

  const handleFavoriteToggle = () => {
    if (!currentLocation) return;
    if (isFav) {
      const updated = removeFavorite(currentLocation.lat, currentLocation.lon);
      onFavoritesChange(updated);
      showToast('Removed from favorites', 'info');
    } else {
      const updated = addFavorite({
        lat: currentLocation.lat,
        lon: currentLocation.lon,
        name: currentLocation.name,
        country: currentLocation.country
      });
      onFavoritesChange(updated);
      showToast('Added to favorites ⭐', 'success');
    }
  };

  const getBgClass = () => {
    const id = condition?.id || 800;
    if (id >= 200 && id < 300) return 'weather-thunder';
    if (id >= 300 && id < 600) return 'weather-rain';
    if (id >= 600 && id < 700) return 'weather-snow';
    if (id >= 700 && id < 800) return 'weather-mist';
    if (id === 800) return 'weather-clear';
    if (id > 800) return 'weather-cloudy';
    return 'weather-default';
  };

  const statItems = [
    { icon: '💧', label: t('humidity'), value: `${main.humidity}%` },
    { icon: '💨', label: t('wind'), value: `${main ? Math.round(wind.speed * 3.6) : '--'} km/h ${getWindDirection(wind.deg || 0)}` },
    { icon: '🔵', label: t('pressure'), value: `${main.pressure} hPa` },
    { icon: '👁️', label: t('visibility'), value: `${(visibility / 1000).toFixed(1)} km (${getVisibilityLabel(visibility)})` },
    { icon: '☀️', label: t('uvIndex'), value: `${weather.uvi || '--'} – ${uvLabel.label}` },
    { icon: '🌅', label: t('sunrise'), value: formatTime(sys.sunrise, timezone) },
    { icon: '🌇', label: t('sunset'), value: formatTime(sys.sunset, timezone) },
    { icon: '🌡️', label: t('feelsLike'), value: `${Math.round(main.feels_like)}°C` },
  ];

  return (
    <div className={`weather-card glass-card ${getBgClass()}`}>
      {/* Card Header */}
      <div className="wc-header">
        <div className="wc-location">
          <h2 className="wc-city">{currentLocation?.name || weather.name}</h2>
          <p className="wc-region">{currentLocation?.country || ''}</p>
          <p className="wc-time">{new Date().toLocaleString('en-IN', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
          })}</p>
        </div>
        <button
          className={`fav-btn ${isFav ? 'active' : ''}`}
          onClick={handleFavoriteToggle}
          title={isFav ? t('removeFavorite') : t('addFavorite')}
        >
          {isFav ? '⭐' : '☆'}
        </button>
      </div>

      {/* Temperature Section */}
      <div className="wc-main">
        <div className="wc-temp-section">
          <span className="wc-temp">{Math.round(main.temp)}°</span>
          <span className="wc-unit">C</span>
        </div>
        <div className="wc-condition">
          {condition && (
            <img
              src={getWeatherIconUrl(condition.icon)}
              alt={condition.description}
              className="wc-icon"
            />
          )}
          <div>
            <p className="wc-desc">{condition?.description?.replace(/\b\w/g, c => c.toUpperCase())}</p>
            <p className="wc-range">
              ↑{Math.round(main.temp_max)}° / ↓{Math.round(main.temp_min)}°
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="wc-stats">
        {statItems.map((stat, i) => (
          <div key={i} className="stat-item">
            <span className="stat-icon">{stat.icon}</span>
            <div className="stat-text">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      {weather.alerts && weather.alerts.length > 0 && (
        <div className="wc-alerts">
          {weather.alerts.slice(0, 2).map((alert, i) => (
            <div key={i} className="alert-item">
              <span>⚠️</span>
              <div>
                <strong>{alert.event}</strong>
                <p>{alert.description?.slice(0, 120)}...</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherCard;
