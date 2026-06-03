import React from 'react';
import './Footer.css';

const Footer = ({ language }) => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-icon">🌐</span>
          <span className="footer-name">WeatherSphere India</span>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} WeatherSphere India. Powered by{' '}
          <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer">
            OpenWeatherMap
          </a>
          . Built with React.js
        </p>
        <div className="footer-links">
          <span>🇮🇳 Made for India</span>
          <span>•</span>
          <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">API Docs</a>
          <span>•</span>
          <span>All India Coverage</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
