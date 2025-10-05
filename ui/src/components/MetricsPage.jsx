import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { getMetrics } from '../api';

const MetricsPage = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const data = await getMetrics();
        setMetrics(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch metrics. Please check if the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-large"></div>
        <p>Loading performance metrics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="alert alert-error">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <div>
            <strong>Error Loading Metrics</strong>
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const barChartData = metrics
    ? [
        { name: 'Accuracy', value: metrics.accuracy * 100, fill: '#3b82f6' },
        { name: 'Precision', value: metrics.precision * 100, fill: '#10b981' },
        { name: 'Recall', value: metrics.recall * 100, fill: '#f59e0b' },
        { name: 'F1 Score', value: metrics.f1_score * 100, fill: '#8b5cf6' },
      ]
    : [];

  const radarChartData = metrics
    ? [
        { metric: 'Accuracy', value: metrics.accuracy * 100 },
        { metric: 'Precision', value: metrics.precision * 100 },
        { metric: 'Recall', value: metrics.recall * 100 },
        { metric: 'F1 Score', value: metrics.f1_score * 100 },
      ]
    : [];

  return (
    <div className="metrics-container">
      <div className="metrics-header">
        <h2 className="page-title">Model Performance Metrics</h2>
        <p className="page-subtitle">
          Comprehensive analysis of the exoplanet classification model's accuracy and reliability
        </p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card metric-card-blue">
          <div className="metric-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <div className="metric-content">
            <div className="metric-label">Accuracy</div>
            <div className="metric-value">{metrics && (metrics.accuracy * 100).toFixed(2)}%</div>
            <div className="metric-description">Overall correctness</div>
          </div>
        </div>

        <div className="metric-card metric-card-green">
          <div className="metric-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div className="metric-content">
            <div className="metric-label">Precision</div>
            <div className="metric-value">{metrics && (metrics.precision * 100).toFixed(2)}%</div>
            <div className="metric-description">Positive prediction accuracy</div>
          </div>
        </div>

        <div className="metric-card metric-card-yellow">
          <div className="metric-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div className="metric-content">
            <div className="metric-label">Recall</div>
            <div className="metric-value">{metrics && (metrics.recall * 100).toFixed(2)}%</div>
            <div className="metric-description">True positive detection rate</div>
          </div>
        </div>

        <div className="metric-card metric-card-purple">
          <div className="metric-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <div className="metric-content">
            <div className="metric-label">F1 Score</div>
            <div className="metric-value">{metrics && (metrics.f1_score * 100).toFixed(2)}%</div>
            <div className="metric-description">Harmonic mean balance</div>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3 className="chart-title">Performance Comparison</h3>
          <p className="chart-subtitle">Bar chart showing all metrics side by side</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis domain={[0, 100]} stroke="#6b7280" />
              <Tooltip
                formatter={(value) => `${value.toFixed(2)}%`}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Multi-dimensional View</h3>
          <p className="chart-subtitle">Radar chart for comprehensive metric analysis</p>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarChartData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="metric" stroke="#6b7280" />
              <PolarRadiusAxis domain={[0, 100]} stroke="#6b7280" />
              <Radar name="Performance" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Tooltip
                formatter={(value) => `${value.toFixed(2)}%`}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="info-section">
        <h3 className="info-section-title">Understanding the Metrics</h3>
        <div className="info-cards-grid">
          <div className="info-card-metric">
            <h4 className="info-card-title">Accuracy</h4>
            <p className="info-card-text">
              The ratio of correct predictions to total predictions. It measures the overall effectiveness of the model across all classes.
            </p>
          </div>
          <div className="info-card-metric">
            <h4 className="info-card-title">Precision</h4>
            <p className="info-card-text">
              The ratio of true positive predictions to all positive predictions. High precision means fewer false positives.
            </p>
          </div>
          <div className="info-card-metric">
            <h4 className="info-card-title">Recall</h4>
            <p className="info-card-text">
              The ratio of true positive predictions to all actual positives. High recall means the model finds most exoplanets.
            </p>
          </div>
          <div className="info-card-metric">
            <h4 className="info-card-title">F1 Score</h4>
            <p className="info-card-text">
              The harmonic mean of precision and recall. It provides a balanced measure of the model's performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsPage;
