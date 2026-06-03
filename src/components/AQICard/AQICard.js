import React from 'react';
import './AQICard.css';
import { getAQILabel } from '../../services/weatherApi';
import { getTranslation } from '../../utils/translations';

const AQICard = ({ aqi, language }) => {
  const t = (key) => getTranslation(language, key);

  if (!aqi) {
    return (
      <div className="aqi-card glass-card">
        <h3 className="aqi-title">🍃 {t('airQuality')}</h3>
        <p className="aqi-unavailable">Air quality data unavailable</p>
      </div>
    );
  }

  const { aqi: aqiValue } = aqi.main;
  const { co, no, no2, o3, so2, pm2_5, pm10, nh3 } = aqi.components;
  const aqiInfo = getAQILabel(aqiValue);

  const aqiPercent = (aqiValue / 5) * 100;

  const pollutants = [
    { name: 'PM2.5', value: pm2_5, unit: 'μg/m³', limit: 25 },
    { name: 'PM10', value: pm10, unit: 'μg/m³', limit: 50 },
    { name: 'CO', value: (co / 1000).toFixed(2), unit: 'mg/m³', limit: 10 },
    { name: 'NO₂', value: no2, unit: 'μg/m³', limit: 40 },
    { name: 'SO₂', value: so2, unit: 'μg/m³', limit: 20 },
    { name: 'O₃', value: o3, unit: 'μg/m³', limit: 100 },
  ];

  const aqiGradient = 'linear-gradient(90deg, #22c55e 0%, #84cc16 20%, #f59e0b 40%, #f97316 60%, #ef4444 80%, #8b5cf6 100%)';

  return (
    <div className="aqi-card glass-card">
      <h3 className="aqi-title">🍃 {t('airQuality')}</h3>

      {/* AQI Score */}
      <div className="aqi-main">
        <div className="aqi-score" style={{ '--aqi-color': aqiInfo.color }}>
          <span className="aqi-number">{aqiValue}</span>
          <span className="aqi-label" style={{ color: aqiInfo.color }}>{aqiInfo.label}</span>
        </div>

        {/* Progress Bar */}
        <div className="aqi-bar-wrap">
          <div className="aqi-bar-bg" style={{ background: aqiGradient }} />
          <div
            className="aqi-indicator"
            style={{ left: `calc(${aqiPercent}% - 6px)` }}
          />
          <div className="aqi-bar-labels">
            <span style={{ color: '#22c55e' }}>Good</span>
            <span style={{ color: '#f59e0b' }}>Moderate</span>
            <span style={{ color: '#ef4444' }}>Poor</span>
          </div>
        </div>
      </div>

      {/* Pollutants Grid */}
      <div className="pollutants-grid">
        {pollutants.map((p, i) => {
          const pct = Math.min((parseFloat(p.value) / p.limit) * 100, 100);
          const color = pct < 50 ? '#22c55e' : pct < 80 ? '#f59e0b' : '#ef4444';
          return (
            <div key={i} className="pollutant-item">
              <div className="pollutant-header">
                <span className="pollutant-name">{p.name}</span>
                <span className="pollutant-value">{typeof p.value === 'number' ? p.value.toFixed(1) : p.value}</span>
              </div>
              <div className="pollutant-bar">
                <div
                  className="pollutant-fill"
                  style={{ width: `${pct}%`, background: color }}
                />
              </div>
              <span className="pollutant-unit">{p.unit}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AQICard;
