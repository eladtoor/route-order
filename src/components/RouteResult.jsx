import { googleMapsUrl, wazeUrl } from '../lib/externalNav.js';
import { formatTotalDistance, formatTotalDuration } from '../lib/route.js';

export default function RouteResult({ route }) {
  if (!route) return null;
  const { origin, orderedStops, legs, totals, roundTrip } = route;

  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-sky-500/10 border border-sky-500/30 px-4 py-3">
        <div className="text-sm text-sky-200">סיכום המסלול</div>
        <div className="text-lg font-semibold text-slate-100">
          {formatTotalDistance(totals.distanceMeters)} · {formatTotalDuration(totals.durationSeconds)}
        </div>
        <div className="text-xs text-slate-400 mt-1">
          {orderedStops.length} עצירות{roundTrip ? ' + חזרה לנקודת ההתחלה' : ''}
        </div>
      </div>

      <ol className="space-y-3">
        <RouteItem
          index={0}
          isStart
          place={origin}
          nextLeg={legs[0]}
        />
        {orderedStops.map((stop, i) => (
          <RouteItem
            key={`${stop.label}-${i}`}
            index={i + 1}
            place={stop}
            nextLeg={legs[i + 1]}
          />
        ))}
        {roundTrip && (
          <RouteItem
            index={orderedStops.length + 1}
            place={origin}
            isReturn
          />
        )}
      </ol>
    </div>
  );
}

function RouteItem({ index, place, nextLeg, isStart, isReturn }) {
  return (
    <li>
      <div className="flex items-start gap-3">
        <div
          className={`flex items-center justify-center w-9 h-9 shrink-0 rounded-full text-sm font-bold ${
            isStart
              ? 'bg-emerald-500 text-white'
              : isReturn
                ? 'bg-slate-600 text-white'
                : 'bg-sky-500 text-white'
          }`}
        >
          {isStart ? '🏁' : isReturn ? '↩' : index}
        </div>
        <div className="flex-1 rounded-xl bg-slate-900/60 border border-slate-700 p-3">
          <div className="text-xs text-slate-400">
            {isStart ? 'התחלה' : isReturn ? 'חזרה לנקודת ההתחלה' : `עצירה ${index}`}
          </div>
          <div className="text-slate-100 font-medium leading-tight">{place.label}</div>
          {!isStart && !isReturn && (
            <div className="mt-2 flex flex-wrap gap-2">
              <a
                href={googleMapsUrl(place)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700"
              >
                פתח ב-Google Maps
              </a>
              <a
                href={wazeUrl(place)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-500/40 hover:bg-indigo-500/30"
              >
                פתח ב-Waze
              </a>
            </div>
          )}
        </div>
      </div>
      {nextLeg && (
        <div className="me-12 mt-1 mb-1 text-xs text-slate-500">
          ↓ {nextLeg.distanceText} · {nextLeg.durationText}
        </div>
      )}
    </li>
  );
}
