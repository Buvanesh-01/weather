import axios from 'axios';

// ============================================================
// IMPORTANT: Replace with your OpenWeatherMap API Key
// Get your free API key at: https://openweathermap.org/api
// ============================================================
const API_KEY = "afc2fabff28ba972beb5a57023961344";
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';
const AIR_URL = 'https://api.openweathermap.org/data/2.5';
const MAP_URL = 'https://tile.openweathermap.org/map';

// Axios instance
const weatherAxios = axios.create({
  timeout: 10000,
  params: { appid: API_KEY, units: 'metric' }
});

// ---- Current Weather ----
export const getCurrentWeather = async (lat, lon) => {
  const res = await weatherAxios.get(`${BASE_URL}/weather`, {
    params: { lat, lon }
  });
  return res.data;
};

// ---- 5-Day / 3-Hour Forecast (used for 7-day + hourly) ----
export const getForecast = async (lat, lon) => {
  const res = await weatherAxios.get(`${BASE_URL}/forecast`, {
    params: { lat, lon, cnt: 40 }
  });
  return res.data;
};

// ---- Air Quality ----
export const getAirQuality = async (lat, lon) => {
  const res = await weatherAxios.get(`${AIR_URL}/air_pollution`, {
    params: { lat, lon }
  });
  return res.data;
};

// ---- Geocoding: Search by name ----
export const searchLocations = async (query) => {
  const res = await weatherAxios.get(`${GEO_URL}/direct`, {
    params: { q: `${query},IN`, limit: 8, appid: API_KEY }
  });
  return res.data;
};

// ---- Reverse Geocoding: lat/lon → city name ----
export const reverseGeocode = async (lat, lon) => {
  const res = await weatherAxios.get(`${GEO_URL}/reverse`, {
    params: { lat, lon, limit: 1, appid: API_KEY }
  });
  return res.data;
};

// ---- UV Index (One Call API) ----
export const getUVIndex = async (lat, lon) => {
  try {
    const res = await weatherAxios.get(`${BASE_URL}/uvi`, {
      params: { lat, lon }
    });
    return res.data;
  } catch {
    return null;
  }
};

// ---- Map Tile URL builder ----
export const getMapTileUrl = (layer) => {
  return `${MAP_URL}/${layer}/{z}/{x}/{y}.png?appid=${API_KEY}`;
};

// ---- Helpers ----
export const getWeatherIconUrl = (iconCode, size = '@2x') => {
  return `https://openweathermap.org/img/wn/${iconCode}${size}.png`;
};

export const getWindDirection = (degrees) => {
  const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  return dirs[Math.round(degrees / 22.5) % 16];
};

export const getAQILabel = (aqi) => {
  const labels = { 1: 'Good', 2: 'Fair', 3: 'Moderate', 4: 'Poor', 5: 'Very Poor' };
  const colors = { 1: '#22c55e', 2: '#84cc16', 3: '#f59e0b', 4: '#f97316', 5: '#ef4444' };
  return { label: labels[aqi] || 'Unknown', color: colors[aqi] || '#94a3b8' };
};

export const formatTime = (unixTime, timezone = 0) => {
  const date = new Date((unixTime + timezone) * 1000);
  return date.toUTCString().slice(17, 22);
};

export const formatDate = (unixTime) => {
  return new Date(unixTime * 1000).toLocaleDateString('en-IN', {
    weekday: 'short', month: 'short', day: 'numeric'
  });
};

export const getUVLabel = (uvi) => {
  if (uvi <= 2) return { label: 'Low', color: '#22c55e' };
  if (uvi <= 5) return { label: 'Moderate', color: '#f59e0b' };
  if (uvi <= 7) return { label: 'High', color: '#f97316' };
  if (uvi <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#8b5cf6' };
};

export const getVisibilityLabel = (meters) => {
  if (meters >= 10000) return 'Excellent';
  if (meters >= 5000) return 'Good';
  if (meters >= 1000) return 'Moderate';
  return 'Poor';
};

export const processDailyForecast = (forecastList) => {
  const dailyMap = {};
  forecastList.forEach(item => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyMap[date]) {
      dailyMap[date] = { ...item, temps: [item.main.temp], rains: [item.pop || 0] };
    } else {
      dailyMap[date].temps.push(item.main.temp);
      dailyMap[date].rains.push(item.pop || 0);
    }
  });
  return Object.values(dailyMap).slice(0, 7).map(day => ({
    ...day,
    tempMin: Math.min(...day.temps),
    tempMax: Math.max(...day.temps),
    avgRain: Math.max(...day.rains)
  }));
};

export const processHourlyForecast = (forecastList) => {
  return forecastList.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
    temp: Math.round(item.main.temp),
    icon: item.weather[0].icon,
    description: item.weather[0].description,
    pop: Math.round((item.pop || 0) * 100),
    humidity: item.main.humidity,
    windSpeed: item.wind.speed
  }));
};
