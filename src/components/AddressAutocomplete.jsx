import { useEffect, useRef, useState } from 'react';
import { loadGoogleMaps } from '../lib/googleMaps.js';

export default function AddressAutocomplete({
  value,
  onChange,
  placeholder,
  autoFocus = false,
}) {
  const inputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const [text, setText] = useState(value?.label ?? '');

  useEffect(() => {
    setText(value?.label ?? '');
  }, [value?.label]);

  useEffect(() => {
    let cancelled = false;
    loadGoogleMaps()
      .then((google) => {
        if (cancelled || !inputRef.current) return;
        const ac = new google.maps.places.Autocomplete(inputRef.current, {
          componentRestrictions: { country: 'il' },
          fields: ['place_id', 'geometry', 'formatted_address', 'name'],
        });
        autocompleteRef.current = ac;
        ac.addListener('place_changed', () => {
          const place = ac.getPlace();
          if (!place || !place.geometry?.location) return;
          const name = place.name?.trim();
          const formatted = place.formatted_address?.trim();
          let label;
          if (name && formatted && !formatted.includes(name)) {
            label = `${name}, ${formatted}`;
          } else {
            label = formatted || name || inputRef.current.value;
          }
          const next = {
            label,
            placeId: place.place_id,
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
          };
          setText(label);
          onChange(next);
        });
      })
      .catch(() => {
        // surfaced via the parent's error state when the user submits
      });
    return () => {
      cancelled = true;
    };
  }, [onChange]);

  return (
    <input
      ref={inputRef}
      type="text"
      inputMode="search"
      autoComplete="off"
      autoFocus={autoFocus}
      placeholder={placeholder}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        if (value) onChange(null);
      }}
      className="w-full rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-500"
    />
  );
}
