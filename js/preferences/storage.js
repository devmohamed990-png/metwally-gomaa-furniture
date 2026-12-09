// Safe localStorage wrapper (private mode / disabled storage won't break the site).
export function readPref(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writePref(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable — preference applies for this page view only */
  }
}
