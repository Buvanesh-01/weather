import React, { useState, useEffect, useRef, useCallback } from 'react';
import './SearchBar.css';
import { searchLocations } from '../../services/weatherApi';
import { getTranslation } from '../../utils/translations';

const SearchBar = ({ onLocationSelect, language, showToast }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [listening, setListening] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const debounceRef = useRef(null);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const t = (key) => getTranslation(language, key);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (!dropdownRef.current?.contains(e.target) && e.target !== inputRef.current) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const fetchSuggestions = useCallback(async (q) => {
    if (q.trim().length < 2) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }
    setLoading(true);
    try {
      const results = await searchLocations(q);
      setSuggestions(results.slice(0, 7));
      setShowDropdown(results.length > 0);
    } catch {
      setSuggestions([]);
      setShowDropdown(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    setFocusedIndex(-1);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(val), 350);
  };

  const handleSelect = (loc) => {
    const name = [loc.name, loc.state, loc.country].filter(Boolean).join(', ');
    setQuery(name);
    setShowDropdown(false);
    setSuggestions([]);
    onLocationSelect(loc.lat, loc.lon, loc.name);
  };

  const handleKeyDown = (e) => {
    if (!showDropdown || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter' && focusedIndex >= 0) {
      handleSelect(suggestions[focusedIndex]);
    } else if (e.key === 'Escape') {
      setShowDropdown(false);
    }
  };

  // Voice Search using Web Speech API
  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      showToast('Voice search not supported in this browser', 'error');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : language === 'ta' ? 'ta-IN' :
                       language === 'te' ? 'te-IN' : language === 'kn' ? 'kn-IN' :
                       language === 'ml' ? 'ml-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const speech = event.results[0][0].transcript;
      setQuery(speech);
      setListening(false);
      fetchSuggestions(speech);
    };
    recognition.onerror = () => {
      setListening(false);
      showToast('Voice search failed. Try again.', 'error');
    };
    recognition.onend = () => setListening(false);
  };

  // Get current GPS location
  const handleGPS = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation not supported', 'error');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onLocationSelect(pos.coords.latitude, pos.coords.longitude, null);
        showToast('Fetching weather for your location...', 'info');
      },
      () => showToast('Location access denied', 'error'),
      { timeout: 8000 }
    );
  };

  const getStateLabel = (loc) => {
    const parts = [loc.name];
    if (loc.state) parts.push(loc.state);
    if (loc.country) parts.push(loc.country);
    return parts.join(', ');
  };

  return (
    <div className="search-wrapper">
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder={t('search')}
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
          autoComplete="off"
          spellCheck="false"
        />
        {loading && <div className="search-spinner" />}
        {query && (
          <button
            className="search-clear"
            onClick={() => { setQuery(''); setSuggestions([]); setShowDropdown(false); inputRef.current.focus(); }}
          >
            ✕
          </button>
        )}
        <button
          className={`search-btn voice-btn ${listening ? 'listening' : ''}`}
          onClick={handleVoiceSearch}
          title={t('voiceSearch')}
        >
          {listening ? '🔴' : '🎤'}
        </button>
        <button
          className="search-btn gps-btn"
          onClick={handleGPS}
          title={t('currentLocation')}
        >
          📍
        </button>
      </div>

      {showDropdown && suggestions.length > 0 && (
        <div ref={dropdownRef} className="search-dropdown">
          {suggestions.map((loc, i) => (
            <button
              key={`${loc.lat}-${loc.lon}-${i}`}
              className={`dropdown-item ${i === focusedIndex ? 'focused' : ''}`}
              onClick={() => handleSelect(loc)}
              onMouseEnter={() => setFocusedIndex(i)}
            >
              <span className="dropdown-pin">📍</span>
              <div className="dropdown-text">
                <span className="dropdown-name">{loc.name}</span>
                <span className="dropdown-sub">{[loc.state, loc.country].filter(Boolean).join(', ')}</span>
              </div>
              <span className="dropdown-coords">
                {loc.lat.toFixed(2)}°N, {loc.lon.toFixed(2)}°E
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
