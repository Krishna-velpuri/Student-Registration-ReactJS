
export const genId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const emailIsValid = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// localStorage helpers
export const loadData = (key, defaultVal) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch (e) {
    console.error("loadData error", e);
    return defaultVal;
  }
};

export const saveData = (key, val) => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.error("saveData error", e);
  }
};
