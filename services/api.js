const API_URL = (process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:3001').replace(/\/$/, '');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const request = async (path, options = {}, retries = 2) => {
  let lastError = null;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch(`${API_URL}${path}`, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      if (response.status === 204) {
        return null;
      }

      const text = await response.text();
      return text ? JSON.parse(text) : null;
    } catch (error) {
      clearTimeout(timeoutId);
      lastError = error;

      if (attempt < retries) {
        await sleep(700 * (attempt + 1));
      }
    }
  }

  throw lastError || new Error('Erreur API inconnue');
};

export const getApiBaseUrl = () => API_URL;

export const pingApi = async () => {
  await request('/photos?_limit=1', { method: 'GET' }, 1);
  return true;
};

export const listRemotePhotos = async () => {
  return await request('/photos', { method: 'GET' });
};

export const createRemotePhoto = async (photo) => {
  return await request('/photos', {
    method: 'POST',
    body: JSON.stringify(photo),
  });
};

export const updateRemotePhoto = async (photo) => {
  return await request(`/photos/${photo.id}`, {
    method: 'PUT',
    body: JSON.stringify(photo),
  });
};

export const deleteRemotePhoto = async (id) => {
  return await request(`/photos/${id}`, {
    method: 'DELETE',
  });
};