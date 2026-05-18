import { useEffect, useRef, useState } from 'react';

function summary(route) {
  const stopCount = Array.isArray(route.stops) ? route.stops.length : 0;
  const parts = [`${stopCount} יעדים`];
  if (route.roundTrip) parts.push('הלוך ושוב');
  return parts.join(' • ');
}

export default function RouteCard({ route, onLoad, onDuplicate, onRename, onDelete }) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [draft, setDraft] = useState(route.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isRenaming && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isRenaming]);

  function startRename() {
    setDraft(route.title);
    setIsRenaming(true);
  }

  function commitRename() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== route.title) {
      onRename(route.id, trimmed);
    }
    setIsRenaming(false);
  }

  function cancelRename() {
    setDraft(route.title);
    setIsRenaming(false);
  }

  function handleDelete() {
    if (window.confirm(`למחוק את המסלול "${route.title}"?`)) {
      onDelete(route.id);
    }
  }

  return (
    <li className="rounded-xl bg-slate-900/60 border border-slate-700 p-3 space-y-2">
      {isRenaming ? (
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitRename();
              else if (e.key === 'Escape') cancelRename();
            }}
            className="flex-1 rounded-lg bg-slate-800 border border-slate-600 px-2.5 py-1.5 text-slate-100 focus:outline-none focus:border-sky-500"
          />
          <button
            type="button"
            onClick={commitRename}
            aria-label="שמור שם"
            className="w-9 h-9 shrink-0 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
          >
            ✓
          </button>
          <button
            type="button"
            onClick={cancelRename}
            aria-label="בטל שינוי שם"
            className="w-9 h-9 shrink-0 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700"
          >
            ×
          </button>
        </div>
      ) : (
        <div>
          <div className="text-slate-100 font-semibold leading-tight">{route.title}</div>
          <div className="text-xs text-slate-400 mt-1">{summary(route)}</div>
        </div>
      )}

      {!isRenaming && (
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => onLoad(route.id)}
            className="text-xs font-medium px-3 py-1.5 rounded-lg bg-sky-500 text-white hover:bg-sky-400"
          >
            טען
          </button>
          <button
            type="button"
            onClick={() => onDuplicate(route.id)}
            className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700"
          >
            שכפל
          </button>
          <button
            type="button"
            onClick={startRename}
            className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700"
          >
            שנה שם
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="text-xs font-medium px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/40 hover:bg-rose-500/20"
          >
            מחק
          </button>
        </div>
      )}
    </li>
  );
}
