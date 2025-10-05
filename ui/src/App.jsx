import { useState } from 'react';
import Dashboard from './components/Dashboard';
import ClassifyForm from './components/ClassifyForm';
import MetricsPage from './components/MetricsPage';
import HealthBadge from './components/HealthBadge';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'classify':
        return <ClassifyForm />;
      case 'metrics':
        return <MetricsPage />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-left">
            <button onClick={() => setCurrentPage('dashboard')} className="nav-brand">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="6"/>
                <circle cx="12" cy="12" r="2"/>
              </svg>
              <span>AstroXplorers</span>
            </button>
            <div className="nav-links">
              <button
                onClick={() => setCurrentPage('dashboard')}
                className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
              >
                Home
              </button>
              <button
                onClick={() => setCurrentPage('classify')}
                className={`nav-link ${currentPage === 'classify' ? 'active' : ''}`}
              >
                Classify
              </button>
              <button
                onClick={() => setCurrentPage('metrics')}
                className={`nav-link ${currentPage === 'metrics' ? 'active' : ''}`}
              >
                Metrics
              </button>
            </div>
          </div>
          <HealthBadge />
        </div>
      </nav>

      <main className="main-content">{renderPage()}</main>

      <footer className="footer">
        <div className="footer-content">
          <p>AstroXplorers Classification System</p>
          <p className="footer-subtitle">Powered by Advanced Machine Learning</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
