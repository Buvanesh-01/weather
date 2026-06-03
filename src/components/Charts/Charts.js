import React, { useState } from 'react';
import './Charts.css';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip,
  Legend, Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { formatDate } from '../../services/weatherApi';
import { getTranslation } from '../../utils/translations';

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip,
  Legend, Filler
);

const chartOptions = (label) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(13, 31, 56, 0.95)',
      titleColor: '#e8f0fe',
      bodyColor: '#94a8c7',
      borderColor: 'rgba(59, 130, 246, 0.3)',
      borderWidth: 1,
      padding: 10,
      cornerRadius: 8,
    }
  },
  scales: {
    x: {
      grid: { color: 'rgba(59, 130, 246, 0.08)', drawBorder: false },
      ticks: { color: '#556880', font: { size: 11 } }
    },
    y: {
      grid: { color: 'rgba(59, 130, 246, 0.08)', drawBorder: false },
      ticks: { color: '#556880', font: { size: 11 } }
    }
  }
});

const Charts = ({ forecast, hourly, language }) => {
  const [activeChart, setActiveChart] = useState('temp');
  const t = (key) => getTranslation(language, key);

  if (!forecast) return null;

  const labels = forecast.map((d, i) => i === 0 ? 'Today' : formatDate(d.dt));

  const tempData = {
    labels,
    datasets: [
      {
        label: 'Max °C',
        data: forecast.map(d => Math.round(d.tempMax)),
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        fill: false,
        tension: 0.4,
        pointBackgroundColor: '#f97316',
        pointRadius: 4,
        borderWidth: 2
      },
      {
        label: 'Min °C',
        data: forecast.map(d => Math.round(d.tempMin)),
        borderColor: '#06b6d4',
        backgroundColor: 'rgba(6, 182, 212, 0.1)',
        fill: '-1',
        tension: 0.4,
        pointBackgroundColor: '#06b6d4',
        pointRadius: 4,
        borderWidth: 2
      }
    ]
  };

  const humidityData = {
    labels,
    datasets: [{
      label: 'Humidity %',
      data: forecast.map(d => d.main?.humidity || 0),
      backgroundColor: 'rgba(6, 182, 212, 0.6)',
      borderColor: '#06b6d4',
      borderWidth: 1,
      borderRadius: 6
    }]
  };

  const windData = {
    labels,
    datasets: [{
      label: 'Wind km/h',
      data: forecast.map(d => Math.round((d.wind?.speed || 0) * 3.6)),
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#8b5cf6',
      pointRadius: 4,
      borderWidth: 2
    }]
  };

  const charts = [
    { id: 'temp', label: '🌡️ Temperature', icon: '🌡️' },
    { id: 'humidity', label: '💧 Humidity', icon: '💧' },
    { id: 'wind', label: '💨 Wind Speed', icon: '💨' }
  ];

  return (
    <div className="charts-card glass-card">
      <div className="charts-header">
        <h3 className="charts-title">📊 {t('analytics')}</h3>
        <div className="chart-tabs">
          {charts.map(c => (
            <button
              key={c.id}
              className={`chart-tab ${activeChart === c.id ? 'active' : ''}`}
              onClick={() => setActiveChart(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-wrapper">
        {activeChart === 'temp' && (
          <div className="chart-container">
            <div className="chart-legend">
              <span><span className="legend-dot" style={{ background: '#f97316' }}></span> High</span>
              <span><span className="legend-dot" style={{ background: '#06b6d4' }}></span> Low</span>
            </div>
            <Line data={tempData} options={chartOptions('°C')} />
          </div>
        )}
        {activeChart === 'humidity' && (
          <div className="chart-container">
            <Bar data={humidityData} options={chartOptions('%')} />
          </div>
        )}
        {activeChart === 'wind' && (
          <div className="chart-container">
            <Line data={windData} options={chartOptions('km/h')} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Charts;
