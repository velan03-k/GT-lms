import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Alert, Snackbar, ThemeProvider, CssBaseline } from '@mui/material';
import { makeTheme } from '../theme/theme';
import { makeSeed, DEMO } from '../data/seed';
import { getCourse, lessonsOf } from '../data/courses';
import * as storage from '../services/storage';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [state, setState] = useState(() => ({ ...makeSeed(), ...storage.loadState() }));
  const [session, setSession] = useState(() => storage.loadSession());
  const [toast, setToast] = useState(null);

  useEffect(() => { storage.saveState(state); }, [state]);

  const notify = useCallback((message, severity = 'success') => setToast({ message, severity, key: Date.now() }), []);
  const update = useCallback((fn) => setState((s) => ({ ...s, ...fn(s) })), []);
  const log = (s, text) => [{ id: Date.now(), text, at: new Date().toISOString() }, ...s.activity].slice(0, 8);

  const login = (email, password, remember = true) => {
    if (email.trim().toLowerCase() !== DEMO.email || password !== DEMO.password) return false;
    const next = { email: DEMO.email };
    storage.saveSession(next, remember);
    setSession(next);
    return true;
  };
  const logout = () => { storage.clearSession(); setSession(null); };
  const reset = () => {
    setState((s) => ({ ...makeSeed(), theme: s.theme, welcomeSeen: true }));
    notify('Demo data restored to its original state', 'info');
  };

  const enroll = (id) => {
    if (state.enrolled[id]) return;
    const course = getCourse(id);
    update((s) => ({
      enrolled: { ...s.enrolled, [id]: { done: [], enrolledAt: new Date().toISOString(), completedAt: null } },
      activity: log(s, `Enrolled in ${course.title}`),
    }));
    notify(`Enrolled in ${course.title} (demo, no payment taken)`);
  };

  const completeLesson = (courseId, lessonId) => {
    const current = state.enrolled[courseId];
    if (!current || current.done.includes(lessonId)) return;
    const course = getCourse(courseId);
    const done = [...current.done, lessonId];
    const finished = done.length === lessonsOf(course).length;
    update((s) => ({
      enrolled: { ...s.enrolled, [courseId]: { ...current, done, completedAt: finished ? new Date().toISOString() : null } },
      lessonsToday: s.lessonsToday + 1,
      activity: log(s, finished ? `Completed the course ${course.title}` : `Completed a lesson in ${course.title}`),
      notifications: finished
        ? [{ id: `n${Date.now()}`, title: 'Certificate ready', body: `Your ${course.title} certificate is available.`, to: '/app/certificates', read: false }, ...s.notifications]
        : s.notifications,
    }));
    notify(finished ? 'Course complete! Your certificate is ready 🎉' : 'Lesson marked complete');
  };

  const stats = useMemo(() => {
    const entries = Object.entries(state.enrolled).filter(([id]) => getCourse(id));
    const progress = (id) => {
      const e = state.enrolled[id];
      return e ? Math.round((e.done.length / lessonsOf(getCourse(id)).length) * 100) : 0;
    };
    const completed = entries.filter(([id]) => progress(id) === 100).map(([id]) => id);
    const hours = Math.round(entries.reduce((sum, [id]) => sum + (getCourse(id).hours * progress(id)) / 100, 0));
    const overall = entries.length ? Math.round(entries.reduce((sum, [id]) => sum + progress(id), 0) / entries.length) : 0;
    return { progress, enrolled: entries.map(([id]) => id), completed, hours, overall, streak: 7 };
  }, [state.enrolled]);

  const theme = useMemo(() => makeTheme(state.theme), [state.theme]);
  const toggleTheme = () => update((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' }));

  return (
    <AppContext.Provider value={{ state, update, session, login, logout, reset, notify, enroll, completeLesson, stats, toggleTheme, log }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
        <Snackbar key={toast?.key} open={!!toast} autoHideDuration={3200} onClose={(_, r) => r !== 'clickaway' && setToast(null)} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
          {toast ? <Alert severity={toast.severity} variant="filled" onClose={() => setToast(null)}>{toast.message}</Alert> : <span />}
        </Snackbar>
      </ThemeProvider>
    </AppContext.Provider>
  );
}
