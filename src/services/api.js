const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:9091';

export const shortenUrl = async (url) => {
  const response = await fetch(`${API_BASE_URL}/api/shorten`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}, ${response.statusText}`);
  }

  return await response.json();
};

export default {
  shortenUrl,
};
