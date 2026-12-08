
const DATA_URL = 'data/motorcycles.json';

let cachedMotorcycles = null;

export async function getMotorcycles() {
  if (cachedMotorcycles) return cachedMotorcycles;

  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    cachedMotorcycles = await response.json();
    return cachedMotorcycles;
  } catch (error) {
    console.error('The motorcycles could not be loaded:', error);
    return [];
  }
}