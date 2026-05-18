import { Loader } from '@googlemaps/js-api-loader';

let loaderPromise = null;

export function loadGoogleMaps() {
  if (!loaderPromise) {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      return Promise.reject(
        new Error('חסר מפתח Google Maps. ודא ש-VITE_GOOGLE_MAPS_API_KEY מוגדר בקובץ .env')
      );
    }
    const loader = new Loader({
      apiKey,
      version: 'weekly',
      libraries: ['places', 'routes'],
      language: 'he',
      region: 'IL',
    });
    loaderPromise = loader.load();
  }
  return loaderPromise;
}
