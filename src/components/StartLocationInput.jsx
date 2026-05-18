import { useState } from 'react';
import AddressAutocomplete from './AddressAutocomplete.jsx';

export default function StartLocationInput({ value, onChange }) {
  const [gpsState, setGpsState] = useState('idle'); // idle | loading | error

  function useMyLocation() {
    if (!navigator.geolocation) {
      setGpsState('error');
      return;
    }
    setGpsState('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({
          label: 'המיקום הנוכחי שלי',
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setGpsState('idle');
      },
      () => setGpsState('error'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label className="text-sm font-medium text-slate-300">נקודת התחלה</label>
        <button
          type="button"
          onClick={useMyLocation}
          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-sky-600/20 text-sky-300 border border-sky-600/40 hover:bg-sky-600/30 active:scale-[0.98] transition"
        >
          {gpsState === 'loading' ? 'מאתר…' : '📍 השתמש במיקום שלי'}
        </button>
      </div>
      <AddressAutocomplete
        value={value}
        onChange={onChange}
        placeholder="כתובת התחלה או לחץ על איתור מיקום"
      />
      {gpsState === 'error' && (
        <p className="text-xs text-rose-400">לא הצלחנו לאתר את המיקום שלך. נסה להזין כתובת ידנית.</p>
      )}
    </div>
  );
}
