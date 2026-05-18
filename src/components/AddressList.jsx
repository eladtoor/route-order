import { useCallback } from 'react';
import AddressAutocomplete from './AddressAutocomplete.jsx';

export default function AddressList({ stops, onChange }) {
  const setStopAt = useCallback(
    (index, value) => {
      const next = [...stops];
      next[index] = value;
      onChange(next);
    },
    [stops, onChange]
  );

  const removeStop = (index) => {
    const next = stops.filter((_, i) => i !== index);
    onChange(next.length ? next : [null]);
  };

  const addStop = () => onChange([...stops, null]);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-300">יעדים</label>
      <ul className="space-y-2">
        {stops.map((stop, i) => (
          <li key={i} className="flex items-stretch gap-2">
            <div className="flex items-center justify-center w-9 shrink-0 rounded-lg bg-slate-800 text-slate-400 text-sm font-semibold">
              {i + 1}
            </div>
            <div className="flex-1">
              <AddressAutocomplete
                value={stop}
                onChange={(v) => setStopAt(i, v)}
                placeholder={`יעד ${i + 1}`}
              />
            </div>
            <button
              type="button"
              onClick={() => removeStop(i)}
              aria-label="הסר יעד"
              className="w-9 shrink-0 rounded-lg bg-slate-800 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={addStop}
        className="w-full rounded-lg border border-dashed border-slate-600 text-slate-300 py-2.5 hover:border-sky-500 hover:text-sky-300 transition"
      >
        + הוסף יעד
      </button>
    </div>
  );
}
