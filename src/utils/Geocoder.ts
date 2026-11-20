export interface GeoCoordinates {
  latitude: number;
  longitude: number;
  displayName: string;
}

interface NominatimResult {
  lat: string;
  lon: string;
  display_name: string;
}

const coordinateCache = new Map<string, GeoCoordinates>();
let lastRequestAt = 0;

/** Resolve a place name once per process, respecting Nominatim's public API rate limit. */
export async function geocodePlace(place: string, country: string): Promise<GeoCoordinates> {
  const query = `${place.trim()}, ${country.trim()}`;
  const cacheKey = query.toLocaleLowerCase();
  const cached = coordinateCache.get(cacheKey);
  if (cached) return cached;

  const waitMs = Math.max(0, 1_000 - (Date.now() - lastRequestAt));
  if (waitMs) await new Promise((resolve) => setTimeout(resolve, waitMs));

  const url = new URL('https://nominatim.openstreetmap.org/search');
  url.searchParams.set('q', query);
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('limit', '1');

  lastRequestAt = Date.now();
  const response = await fetch(url, {
    headers: {
      'User-Agent': '2026B3PlaywrightAPIGroupA/1.0 (UI test geocoding)',
      'Accept-Language': 'en',
    },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    throw new Error(`Could not resolve '${query}' (geocoder HTTP ${response.status})`);
  }

  const results = await response.json() as NominatimResult[];
  const result = results[0];
  if (!result) throw new Error(`No map coordinates were found for '${query}'`);

  const latitude = Number(result.lat);
  const longitude = Number(result.lon);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error(`The geocoder returned invalid coordinates for '${query}'`);
  }

  const coordinates = { latitude, longitude, displayName: result.display_name };
  coordinateCache.set(cacheKey, coordinates);
  return coordinates;
}
