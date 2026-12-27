// Safe wrappers: storage can be unavailable (private mode, sandboxed frames).
const STATE = 'learnsphere_state_v1';
const SESSION = 'learnsphere_session';

const read = (store, key) => {
  try { return JSON.parse(window[store].getItem(key)); } catch { return null; }
};
const write = (store, key, value) => {
  try { window[store].setItem(key, JSON.stringify(value)); return true; } catch { return false; }
};
const remove = (store, key) => {
  try { window[store].removeItem(key); } catch { /* ignore */ }
};

export const loadState = () => read('localStorage', STATE);
export const saveState = (s) => write('localStorage', STATE, s);
export const loadSession = () => read('localStorage', SESSION) || read('sessionStorage', SESSION);
export const saveSession = (s, remember) => write(remember ? 'localStorage' : 'sessionStorage', SESSION, s);
export const clearSession = () => { remove('localStorage', SESSION); remove('sessionStorage', SESSION); };
