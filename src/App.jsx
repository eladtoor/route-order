import { useMemo, useState } from 'react';
import StartLocationInput from './components/StartLocationInput.jsx';
import AddressList from './components/AddressList.jsx';
import RoundTripToggle from './components/RoundTripToggle.jsx';
import RouteResult from './components/RouteResult.jsx';
import { computeOptimalRoute } from './lib/route.js';

export default function App() {
  const [origin, setOrigin] = useState(null);
  const [stops, setStops] = useState([null, null]);
  const [roundTrip, setRoundTrip] = useState(true);
  const [route, setRoute] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const validStops = useMemo(() => stops.filter(Boolean), [stops]);
  const canSubmit = origin && validStops.length >= 1 && !loading;

  async function onCalculate() {
    setError(null);
    setRoute(null);
    if (!origin) {
      setError('יש להזין נקודת התחלה.');
      return;
    }
    if (validStops.length < 1) {
      setError('יש להוסיף לפחות יעד אחד עם כתובת מאומתת.');
      return;
    }
    setLoading(true);
    try {
      const result = await computeOptimalRoute({
        origin,
        stops: validStops,
        roundTrip,
      });
      setRoute(result);
    } catch (e) {
      setError(e.message || 'אירעה שגיאה בחישוב המסלול.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-xl px-4 pt-6 pb-24">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-slate-50">מסלול מהיר</h1>
          <p className="text-sm text-slate-400 mt-1">
            הזן את היעדים שלך וקבל את הסדר היעיל ביותר לבקר בהם.
          </p>
        </header>

        <div className="space-y-5 rounded-2xl bg-slate-800/40 border border-slate-700 p-4">
          <StartLocationInput value={origin} onChange={setOrigin} />
          <AddressList stops={stops} onChange={setStops} />
          <RoundTripToggle value={roundTrip} onChange={setRoundTrip} />

          {error && (
            <div className="rounded-lg bg-rose-500/10 border border-rose-500/40 text-rose-200 text-sm p-3">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={onCalculate}
            disabled={!canSubmit}
            className="w-full rounded-xl bg-sky-500 text-white font-semibold py-3 hover:bg-sky-400 disabled:bg-slate-700 disabled:text-slate-500 transition active:scale-[0.99]"
          >
            {loading ? 'מחשב מסלול…' : 'חשב מסלול'}
          </button>
        </div>

        {route && (
          <section className="mt-6">
            <RouteResult route={route} />
          </section>
        )}

        <footer className="mt-10 text-center text-xs text-slate-500">
          הסדר חושב באמצעות Google Directions עם אופטימיזציה של נקודות הביניים.
        </footer>
      </div>
    </div>
  );
}
