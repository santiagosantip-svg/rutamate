export type LatLngTuple = [number, number];

export interface RoutePoint {
  lat: number;
  lng: number;
}

const OSRM_BASE = 'https://router.project-osrm.org/route/v1/driving';

function straightLineRoute(origin: RoutePoint, destination: RoutePoint): LatLngTuple[] {
  return [
    [origin.lat, origin.lng],
    [destination.lat, destination.lng],
  ];
}

export async function fetchDrivingRoute(
  origin: RoutePoint,
  destination: RoutePoint,
): Promise<LatLngTuple[]> {
  const url =
    `${OSRM_BASE}/${origin.lng},${origin.lat};${destination.lng},${destination.lat}` +
    '?overview=full&geometries=geojson';

  try {
    const response = await fetch(url);
    if (!response.ok) {
      return straightLineRoute(origin, destination);
    }

    const data = await response.json();
    const coordinates = data?.routes?.[0]?.geometry?.coordinates as [number, number][] | undefined;

    if (!coordinates?.length) {
      return straightLineRoute(origin, destination);
    }

    return coordinates.map(([lng, lat]) => [lat, lng]);
  } catch {
    return straightLineRoute(origin, destination);
  }
}

export function getPointAtProgress(route: LatLngTuple[], progress: number): LatLngTuple {
  if (route.length === 0) return [0, 0];
  if (route.length === 1) return route[0];

  const clamped = Math.max(0, Math.min(100, progress)) / 100;
  const index = Math.round(clamped * (route.length - 1));
  return route[index];
}
