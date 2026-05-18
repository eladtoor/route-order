function coordsFromPlace(place) {
  if (place.lat != null && place.lng != null) return `${place.lat},${place.lng}`;
  return null;
}

export function googleMapsUrl(place) {
  const coords = coordsFromPlace(place);
  const query = coords ?? encodeURIComponent(place.label);
  const placeIdParam = place.placeId ? `&destination_place_id=${place.placeId}` : '';
  return `https://www.google.com/maps/dir/?api=1&destination=${query}${placeIdParam}`;
}

export function wazeUrl(place) {
  const coords = coordsFromPlace(place);
  if (coords) {
    return `https://waze.com/ul?ll=${coords}&navigate=yes`;
  }
  return `https://waze.com/ul?q=${encodeURIComponent(place.label)}&navigate=yes`;
}
