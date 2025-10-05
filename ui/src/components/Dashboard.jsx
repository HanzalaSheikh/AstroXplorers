const Dashboard = ({ onNavigate }) => {
  return (
    <div className="dashboard-container">
      <div className="hero-section">
        <div className="hero-badge">ML-Powered Classification</div>
        <h1 className="hero-title">
          Discover Exoplanets with
          <span className="gradient-text"> Machine Learning</span>
        </h1>
        <p className="hero-subtitle">
          Advanced AI-powered system for classifying exoplanets based on orbital mechanics and physical properties
        </p>
      </div>

      <div className="feature-grid">
        <div className="feature-card" onClick={() => onNavigate('classify')}>
          <div className="feature-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v6l4 2"/>
            </svg>
          </div>
          <h3 className="feature-title">Quick Classification</h3>
          <p className="feature-description">
            Enter orbital period, radius, and mass parameters to instantly classify exoplanets with confidence scores
          </p>
          <div className="feature-arrow">→</div>
        </div>

        <div className="feature-card" onClick={() => onNavigate('metrics')}>
          <div className="feature-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18"/>
              <path d="M18 17V9"/>
              <path d="M13 17v-6"/>
              <path d="M8 17v-3"/>
            </svg>
          </div>
          <h3 className="feature-title">Performance Metrics</h3>
          <p className="feature-description">
            View detailed model performance statistics including accuracy, precision, recall, and F1 scores
          </p>
          <div className="feature-arrow">→</div>
        </div>

        <div className="feature-card info-card">
          <div className="feature-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4"/>
              <path d="M12 8h.01"/>
            </svg>
          </div>
          <h3 className="feature-title">About the Model</h3>
          <p className="feature-description">
            Trained on comprehensive exoplanet datasets using state-of-the-art machine learning algorithms
          </p>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-item">
          <div className="stat-number">3</div>
          <div className="stat-label">Input Parameters</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-number">Real-time</div>
          <div className="stat-label">Classification</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-number">High</div>
          <div className="stat-label">Accuracy</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
