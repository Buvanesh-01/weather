import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({
  darkMode, setDarkMode,
  language, setLanguage,
  activeTab, setActiveTab,
  currentLocation
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = [
    { id: 'dashboard', icon: '🌤️', label: 'Dashboard' },
    { id: 'favorites', icon: '⭐', label: 'Favorites' },
    { id: 'settings', icon: '⚙️', label: 'Settings' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="navbar-brand" onClick={() => setActiveTab('dashboard')}>
          <span className="brand-icon">🌐</span>
          <div className="brand-text">
            <span className="brand-name">WeatherSphere</span>
            <span className="brand-sub">India</span>
          </div>
        </div>

        {/* Location Breadcrumb */}
        {currentLocation && (
          <div className="navbar-location">
            <span className="loc-pin">📍</span>
            <span className="loc-name">{currentLocation.name}</span>
            {currentLocation.country && (
              <span className="loc-country">{currentLocation.country}</span>
            )}
          </div>
        )}

        {/* Desktop Tabs */}
        <div className="navbar-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="navbar-controls">
          {/* Language */}
          <select
            className="lang-picker"
            value={language}
            onChange={e => setLanguage(e.target.value)}
            title="Select Language"
          >
            <option value="en">EN</option>
            <option value="hi">HI</option>
            <option value="ta">TA</option>
            <option value="te">TE</option>
            <option value="kn">KN</option>
            <option value="ml">ML</option>
          </select>

          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* Mobile Menu */}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`mobile-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => { setActiveTab(tab.id); setMenuOpen(false); }}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
