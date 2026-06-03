import React, { useState } from 'react';
import './Favorites.css';
import { removeFavorite } from '../../utils/storage';
import { getTranslation } from '../../utils/translations';

const Favorites = ({
  favorites, onFavoritesChange,
  onLocationSelect, language, currentLocation
}) => {
  const t = (key) => getTranslation(language, key);

  const handleRemove = (lat, lon, e) => {
    e.stopPropagation();
    const updated = removeFavorite(lat, lon);
    onFavoritesChange(updated);
  };

  const handleSelect = (fav) => {
    onLocationSelect(fav.lat, fav.lon, fav.name);
  };

  if (favorites.length === 0) {
    return (
      <div className="favorites-empty glass-card fade-in">
        <div className="empty-icon">⭐</div>
        <h3>No Favorites Yet</h3>
        <p>Search for a location and tap ☆ to add it to your favorites.</p>
      </div>
    );
  }

  return (
    <div className="favorites-page fade-in">
      <h2 className="fav-page-title">⭐ {t('favorites')}</h2>
      <div className="favorites-grid">
        {favorites.map((fav, i) => {
          const isActive = currentLocation?.lat === fav.lat && currentLocation?.lon === fav.lon;
          return (
            <div
              key={`${fav.lat}-${fav.lon}`}
              className={`fav-card glass-card ${isActive ? 'active' : ''}`}
              onClick={() => handleSelect(fav)}
            >
              <div className="fav-card-body">
                <div className="fav-location">
                  <span className="fav-pin">📍</span>
                  <div>
                    <h4 className="fav-name">{fav.name}</h4>
                    <p className="fav-country">{fav.country || 'India'}</p>
                  </div>
                </div>
                <div className="fav-coords">
                  {fav.lat.toFixed(3)}°N, {fav.lon.toFixed(3)}°E
                </div>
              </div>
              <div className="fav-actions">
                {isActive && <span className="fav-active-badge">📍 Current</span>}
                <button
                  className="fav-view-btn"
                  onClick={(e) => { e.stopPropagation(); handleSelect(fav); }}
                >
                  View Weather
                </button>
                <button
                  className="fav-remove-btn"
                  onClick={(e) => handleRemove(fav.lat, fav.lon, e)}
                  title="Remove from favorites"
                >
                  🗑️
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Favorites;
