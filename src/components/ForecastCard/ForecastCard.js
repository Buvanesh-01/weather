import React, { useState } from 'react';
import './ForecastCard.css';
import { getWeatherIconUrl, formatDate } from '../../services/weatherApi';
import { getTranslation } from '../../utils/translations';

const ForecastCard = ({ hourly, forecast, language }) => {
  const [view, setView] = useState('hourly');
  const t = (key) => getTranslation(language, key);

  if (!hourly && !forecast) return null;

  return (
    <div className="forecast-card glass-card">
      {/* Toggle */}
      <div className="forecast-header">
        <div className="forecast-tabs">
          <button
            className={`forecast-tab ${view === 'hourly' ? 'active' : ''}`}
            onClick={() => setView('hourly')}
          >
            ⏰ {t('hourlyForecast')}
          </button>
          <button
            className={`forecast-tab ${view === 'weekly' ? 'active' : ''}`}
            onClick={() => setView('weekly')}
          >
            📅 {t('weekForecast')}
          </button>
        </div>
      </div>

      {/* Hourly */}
      {view === 'hourly' && hourly && (
        <div className="hourly-scroll">
          {hourly.map((hour, i) => (
            <div key={i} className="hourly-item">
              <span className="hourly-time">{hour.time}</span>
              <img
                src={getWeatherIconUrl(hour.icon, '')}
                alt={hour.description}
                className="hourly-icon"
              />
              <span className="hourly-temp">{hour.temp}°</span>
              <div className="hourly-rain">
                <span className="rain-icon">💧</span>
                <span className="rain-pct">{hour.pop}%</span>
              </div>
              <div className="hourly-wind">
                <span>💨</span>
                <span>{Math.round(hour.windSpeed * 3.6)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 7-Day */}
      {view === 'weekly' && forecast && (
        <div className="weekly-list">
          {forecast.map((day, i) => (
            <div key={i} className="weekly-item">
              <span className="weekly-day">{i === 0 ? 'Today' : formatDate(day.dt)}</span>
              <img
                src={getWeatherIconUrl(day.weather?.[0]?.icon || '01d', '')}
                alt={day.weather?.[0]?.description}
                className="weekly-icon"
              />
              <span className="weekly-desc">{day.weather?.[0]?.description?.replace(/\b\w/g, c => c.toUpperCase())}</span>
              <div className="weekly-rain">
                <span>💧</span>
                <span>{Math.round(day.avgRain * 100)}%</span>
              </div>
              <div className="weekly-temps">
                <span className="temp-high">{Math.round(day.tempMax)}°</span>
                <div className="temp-bar">
                  <div
                    className="temp-bar-fill"
                    style={{
                      left: `${((day.tempMin + 10) / 60) * 100}%`,
                      width: `${((day.tempMax - day.tempMin) / 60) * 100}%`
                    }}
                  />
                </div>
                <span className="temp-low">{Math.round(day.tempMin)}°</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ForecastCard;
