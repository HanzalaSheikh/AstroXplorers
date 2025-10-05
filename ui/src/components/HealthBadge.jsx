import { useState, useEffect } from 'react';
import { getHealth } from '../api';

const HealthBadge = () => {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        await getHealth();
        setStatus('online');
      } catch (error) {
        setStatus('offline');
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`health-badge health-badge-${status}`}>
      <span className="health-dot"></span>
      {status === 'loading' && 'Checking...'}
      {status === 'online' && 'Backend Online'}
      {status === 'offline' && 'Backend Offline'}
    </div>
  );
};

export default HealthBadge;
