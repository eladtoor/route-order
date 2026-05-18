import { useMemo, useState } from 'react';
import StartLocationInput from './components/StartLocationInput.jsx';
import AddressList from './components/AddressList.jsx';
import RoundTripToggle from './components/RoundTripToggle.jsx';
import RouteResult from './components/RouteResult.jsx';
import RouteTitleInput from './components/RouteTitleInput.jsx';
import SavedRoutesList from './components/SavedRoutesList.jsx';
import { computeOptimalRoute } from './lib/route.js';
import {
  loadAll,
  upsert,
  remove,
  rename,
  duplicate,
} from './lib/savedRoutes.js';

export default function App() {
  const [view, setView] = useState('list');
  const [routes, setRoutes] = useState(() => loadAll());

  const [title, setTitle] = useState('');
  const [origin, setOrigin] = useState(null);
  const [stops, setStops] = useState([null, null]);
  const [roundTrip, setRoundTrip] = useState(true);
  const [editingRouteId, setEditingRouteId] = useState(null);

  const [route, setRoute] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const validStops = useMemo(() => stops.filter(Boolean), [stops]);
  const canSubmit = origin && validStops.length >= 1 && !loading;

  function refreshRoutes() {
    setRoutes(loadAll());
  }

  function onCreate() {
    setTitle('');
    setOrigin(null);
    setStops([null, null]);
    setRoundTrip(true);
    setRoute(null);
    setError(null);
    setEditingRouteId(null);
    setView('edit');
  }

  function onLoadRoute(id) {
    const r = routes.find((x) => x.id === id);
    if (!r) return;
    setTitle(r.title || '');
    setOrigin(r.origin || null);
    setStops(r.stops && r.stops.length ? r.stops : [null, null]);
    setRoundTrip(!!r.roundTrip);
    setRoute(null);
    setError(null);
    setEditingRouteId(r.id);
    setView('edit');
  }

  function onDuplicateRoute(id) {
    duplicate(id);
    refreshRoutes();
  }

  function onRenameRoute(id, newTitle) {
    rename(id, newTitle);
    refreshRoutes();
  }

  function onDeleteRoute(id) {
    remove(id);
    refreshRoutes();
  }

  function onBack() {
    setError(null);
    setView('list');
  }

  function onSaveRoute() {
    setError(null);
    const trimmed = title.trim();
    if (!trimmed) {
      setError('יש להזין שם למסלול.');
      return;
    }
    if (!origin) {
      setError('יש להזין נקודת התחלה.');
      return;
    }
    if (validStops.length < 1) {
      setError('יש להוסיף לפחות יעד אחד עם כתובת מאומתת.');
      return;
    }
    try {
      upsert({
        id: editingRouteId,
        title: trimmed,
        origin,
        stops: validStops,
        roundTrip,
      });
      refreshRoutes();
      setView('list');
    } catch (e) {
      setError(e.message || 'אירעה שגיאה בשמירת המסלול.');
    }
  }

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

        {view === 'list' ? (
          <SavedRoutesList
            routes={routes}
            onCreate={onCreate}
            onLoad={onLoadRoute}
            onDuplicate={onDuplicateRoute}
            onRename={onRenameRoute}
            onDelete={onDeleteRoute}
          />
        ) : (
          <>
            <div className="space-y-5 rounded-2xl bg-slate-800/40 border border-slate-700 p-4">
              <RouteTitleInput value={title} onChange={setTitle} />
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

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onSaveRoute}
                  className="flex-1 rounded-xl bg-emerald-500 text-white font-semibold py-3 hover:bg-emerald-400 transition active:scale-[0.99]"
                >
                  {editingRouteId ? 'עדכן מסלול' : 'שמור מסלול'}
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="rounded-xl bg-slate-800 text-slate-100 border border-slate-700 font-semibold py-3 px-5 hover:bg-slate-700 transition"
                >
                  חזרה
                </button>
              </div>
            </div>

            {route && (
              <section className="mt-6">
                <RouteResult route={route} />
              </section>
            )}
          </>
        )}

        <footer className="mt-10 text-center text-xs text-slate-500">
          הסדר חושב באמצעות Google Directions עם אופטימיזציה של נקודות הביניים.
        </footer>
      </div>
    </div>
  );
}
