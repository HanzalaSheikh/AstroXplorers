const API_BASE_URL = 'http://127.0.0.1:8000';

export const getHealth = async () => {
  const response = await fetch(`${API_BASE_URL}/`);
  if (!response.ok) {
    throw new Error('Backend health check failed');
  }
  return response.json();
};

export const classifyExoplanet = async (input) => {
  const response = await fetch(`${API_BASE_URL}/classify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new Error('Classification request failed');
  }
  return response.json();
};

export const getMetrics = async () => {
  const response = await fetch(`${API_BASE_URL}/metrics`);
  if (!response.ok) {
    throw new Error('Failed to fetch metrics');
  }
  return response.json();
};
