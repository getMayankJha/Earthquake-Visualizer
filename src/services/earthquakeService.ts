import type { EarthquakeData } from '../types/earthquake';

const USGS_API_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson';

export async function fetchEarthquakes(): Promise<EarthquakeData> {
  const response = await fetch(USGS_API_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch earthquake data: ${response.statusText}`);
  }

  const data: EarthquakeData = await response.json();
  return data;
}
