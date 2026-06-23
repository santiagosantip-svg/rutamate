export interface GeocodeResult {
  displayName: string;
  shortName: string;
  lat: number;
  lng: number;
}

const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org/search';

interface NominatimResponseItem {
  display_name: string;
  lat: string;
  lon: string;
  name?: string;
  address?: Record<string, string>;
}

function buildShortName(item: NominatimResponseItem): string {
  const addr = item.address ?? {};
  const primary =
    item.name ||
    addr.road ||
    addr.neighbourhood ||
    addr.suburb ||
    addr.city ||
    addr.town ||
    addr.village ||
    item.display_name.split(',')[0];

  const context = addr.city || addr.town || addr.village || addr.state || addr.country;

  if (context && context !== primary) {
    return `${primary}, ${context}`;
  }
  return primary;
}

export async function searchPlaces(
  query: string,
  signal?: AbortSignal,
): Promise<GeocodeResult[]> {
  const trimmed = query.trim();
  if (trimmed.length < 3) return [];

  const params = new URLSearchParams({
    format: 'json',
    addressdetails: '1',
    limit: '5',
    'accept-language': 'es',
    q: trimmed,
  });

  try {
    const response = await fetch(`${NOMINATIM_BASE}?${params.toString()}`, {
      signal,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) return [];

    const data = (await response.json()) as NominatimResponseItem[];

    return data.map((item) => ({
      displayName: item.display_name,
      shortName: buildShortName(item),
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
    }));
  } catch {
    return [];
  }
}
