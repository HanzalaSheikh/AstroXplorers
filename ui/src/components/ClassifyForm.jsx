import { useState } from 'react';
import { classifyExoplanet } from '../api';

const ClassifyForm = () => {
  const [formData, setFormData] = useState({
    orbital_period: '',
    radius: '',
    mass: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const input = {
        orbital_period: parseFloat(formData.orbital_period),
        radius: parseFloat(formData.radius),
        mass: parseFloat(formData.mass),
      };

      const response = await classifyExoplanet(input);
      setResult(response);
    } catch (err) {
      setError(err.message || 'Failed to classify exoplanet. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ orbital_period: '', radius: '', mass: '' });
    setResult(null);
    setError(null);
  };

  const handleExample = () => {
    setFormData({
      orbital_period: '365.2',
      radius: '1.0',
      mass: '1.0',
    });
  };

  return (
    <div className="classify-container">
      <div className="classify-header">
        <h2 className="page-title">Exoplanet Classification</h2>
        <p className="page-subtitle">
          Enter the physical properties of a celestial body to determine if it's an exoplanet
        </p>
      </div>

      <div className="classify-layout">
        <div className="form-section">
          <form onSubmit={handleSubmit} className="classify-form">
            <div className="form-group">
              <label htmlFor="orbital_period" className="form-label">
                <span className="label-text">Orbital Period</span>
                <span className="label-unit">days</span>
              </label>
              <input
                type="number"
                id="orbital_period"
                name="orbital_period"
                value={formData.orbital_period}
                onChange={handleChange}
                step="any"
                required
                className="form-input"
                placeholder="e.g., 365.2"
              />
              <p className="form-hint">Time taken to complete one orbit around its star</p>
            </div>

            <div className="form-group">
              <label htmlFor="radius" className="form-label">
                <span className="label-text">Radius</span>
                <span className="label-unit">Earth radii</span>
              </label>
              <input
                type="number"
                id="radius"
                name="radius"
                value={formData.radius}
                onChange={handleChange}
                step="any"
                required
                className="form-input"
                placeholder="e.g., 1.0"
              />
              <p className="form-hint">Size relative to Earth's radius</p>
            </div>

            <div className="form-group">
              <label htmlFor="mass" className="form-label">
                <span className="label-text">Mass</span>
                <span className="label-unit">Earth masses</span>
              </label>
              <input
                type="number"
                id="mass"
                name="mass"
                value={formData.mass}
                onChange={handleChange}
                step="any"
                required
                className="form-input"
                placeholder="e.g., 1.0"
              />
              <p className="form-hint">Mass relative to Earth's mass</p>
            </div>

            <div className="button-group">
              <button type="submit" disabled={loading} className="btn btn-primary">
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Classifying...
                  </>
                ) : (
                  'Classify Exoplanet'
                )}
              </button>
              <button type="button" onClick={handleExample} className="btn btn-secondary">
                Use Example
              </button>
              <button type="button" onClick={handleReset} className="btn btn-ghost">
                Reset
              </button>
            </div>
          </form>

          <div className="info-box">
            <h4 className="info-title">Need help?</h4>
            <p className="info-text">
              Try the example values for Earth-like parameters, or experiment with different values to see how the model classifies various celestial bodies.
            </p>
          </div>
        </div>

        <div className="result-section">
          {error && (
            <div className="alert alert-error">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <div>
                <strong>Error</strong>
                <p>{error}</p>
              </div>
            </div>
          )}

          {result && (
            <div className="result-card">
              <div className="result-header">
                <div className={`result-badge ${result.prediction === 1 ? 'badge-success' : 'badge-warning'}`}>
                  {result.prediction === 1 ? 'Confirmed Exoplanet' : 'Not an Exoplanet'}
                </div>
                <div className="confidence-score">
                  <span className="confidence-label">Confidence</span>
                  <span className="confidence-value">{(result.confidence * 100).toFixed(1)}%</span>
                </div>
              </div>

              <div className="confidence-bar">
                <div
                  className="confidence-fill"
                  style={{ width: `${result.confidence * 100}%` }}
                ></div>
              </div>

              <div className="result-details">
                <h4 className="details-title">Input Parameters</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Orbital Period</span>
                    <span className="detail-value">{result.input.orbital_period} days</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Radius</span>
                    <span className="detail-value">{result.input.radius} R⊕</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Mass</span>
                    <span className="detail-value">{result.input.mass} M⊕</span>
                  </div>
                </div>
              </div>

              <div className="result-interpretation">
                <h4 className="interpretation-title">Interpretation</h4>
                <p className="interpretation-text">
                  {result.prediction === 1
                    ? `Based on the provided parameters, this celestial body exhibits characteristics consistent with confirmed exoplanets. The model is ${(result.confidence * 100).toFixed(1)}% confident in this classification.`
                    : `The provided parameters suggest this celestial body does not match the typical characteristics of confirmed exoplanets. The model is ${(result.confidence * 100).toFixed(1)}% confident in this assessment.`
                  }
                </p>
              </div>
            </div>
          )}

          {!result && !error && (
            <div className="placeholder-card">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="6"/>
                <circle cx="12" cy="12" r="2"/>
              </svg>
              <h3>Ready to Classify</h3>
              <p>Enter the exoplanet parameters and submit to see the classification results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassifyForm;
