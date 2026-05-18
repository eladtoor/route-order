import { loadGoogleMaps } from './googleMaps.js';

function toLatLng(place) {
  if (place.placeId) {
    return { placeId: place.placeId };
  }
  if (place.lat != null && place.lng != null) {
    return { lat: place.lat, lng: place.lng };
  }
  return place.label;
}

export async function computeOptimalRoute({ origin, stops, roundTrip }) {
  if (!origin) {
    throw new Error('יש להזין נקודת התחלה.');
  }
  if (!stops || stops.length < 1) {
    throw new Error('יש להוסיף לפחות יעד אחד.');
  }

  const google = await loadGoogleMaps();
  const directionsService = new google.maps.DirectionsService();

  const fixedDestination = roundTrip ? origin : stops[stops.length - 1];
  const waypointStops = roundTrip ? stops : stops.slice(0, -1);

  const request = {
    origin: toLatLng(origin),
    destination: toLatLng(fixedDestination),
    waypoints: waypointStops.map((s) => ({ location: toLatLng(s), stopover: true })),
    optimizeWaypoints: true,
    travelMode: google.maps.TravelMode.DRIVING,
  };

  const result = await directionsService.route(request);
  const route = result.routes[0];
  const order = route.waypoint_order;

  const orderedWaypoints = order.map((i) => waypointStops[i]);
  const orderedStops = roundTrip
    ? orderedWaypoints
    : [...orderedWaypoints, stops[stops.length - 1]];

  const legs = route.legs.map((leg) => ({
    distanceMeters: leg.distance?.value ?? 0,
    distanceText: leg.distance?.text ?? '',
    durationSeconds: leg.duration?.value ?? 0,
    durationText: leg.duration?.text ?? '',
  }));

  const totals = legs.reduce(
    (acc, l) => {
      acc.distanceMeters += l.distanceMeters;
      acc.durationSeconds += l.durationSeconds;
      return acc;
    },
    { distanceMeters: 0, durationSeconds: 0 }
  );

  return {
    origin,
    orderedStops,
    legs,
    totals,
    roundTrip,
  };
}

export function formatTotalDuration(totalSeconds) {
  const minutes = Math.round(totalSeconds / 60);
  if (minutes < 60) return `${minutes} דקות`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins ? `${hours} שעות ו-${mins} דקות` : `${hours} שעות`;
}

export function formatTotalDistance(totalMeters) {
  if (totalMeters < 1000) return `${totalMeters} מ׳`;
  return `${(totalMeters / 1000).toFixed(1)} ק"מ`;
}
