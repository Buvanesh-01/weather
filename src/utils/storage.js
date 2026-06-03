// Local Storage utilities

export const STORAGE_KEYS = {
  THEME: 'ws_theme',
  LANGUAGE: 'ws_language',
  FAVORITES: 'ws_favorites',
  LAST_LOCATION: 'ws_last_location',
  UNIT: 'ws_unit'
};

export const getFromStorage = (key, fallback = null) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('Storage write failed:', e);
  }
};

export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.warn('Storage remove failed:', e);
  }
};

// Favorites management
export const getFavorites = () => getFromStorage(STORAGE_KEYS.FAVORITES, []);

export const addFavorite = (location) => {
  const favs = getFavorites();
  const exists = favs.some(f => f.lat === location.lat && f.lon === location.lon);
  if (!exists) {
    const updated = [...favs, location];
    setToStorage(STORAGE_KEYS.FAVORITES, updated);
    return updated;
  }
  return favs;
};

export const removeFavorite = (lat, lon) => {
  const favs = getFavorites();
  const updated = favs.filter(f => !(f.lat === lat && f.lon === lon));
  setToStorage(STORAGE_KEYS.FAVORITES, updated);
  return updated;
};

export const isFavorite = (lat, lon) => {
  return getFavorites().some(f => f.lat === lat && f.lon === lon);
};
