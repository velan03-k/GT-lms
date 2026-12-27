import { Component } from 'react';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppProvider } from './context/AppContext';
import AppRoutes from './routes/AppRoutes';

class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div style={{ padding: 40, textAlign: 'center', fontFamily: 'sans-serif' }}>
        <h1>Something went wrong</h1>
        <button type="button" onClick={() => { try { localStorage.clear(); } catch { /* ignore */ } window.location.hash = '/'; window.location.reload(); }}>Reset the demo and reload</button>
      </div>
    );
  }
}

// HashRouter works on any static host without server rewrite rules.
export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <HashRouter>
          <AppProvider>
            <AppRoutes />
          </AppProvider>
        </HashRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
