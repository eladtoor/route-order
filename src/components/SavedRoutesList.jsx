import RouteCard from './RouteCard.jsx';

export default function SavedRoutesList({
  routes,
  onCreate,
  onLoad,
  onDuplicate,
  onRename,
  onDelete,
}) {
  const isEmpty = !routes || routes.length === 0;

  return (
    <div className="space-y-4 rounded-2xl bg-slate-800/40 border border-slate-700 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-100">המסלולים שלי</h2>
        {!isEmpty && (
          <span className="text-xs text-slate-400">{routes.length} מסלולים</span>
        )}
      </div>

      {isEmpty ? (
        <p className="text-sm text-slate-400 text-center py-6">
          עדיין אין מסלולים שמורים.
        </p>
      ) : (
        <ul className="space-y-2">
          {routes.map((r) => (
            <RouteCard
              key={r.id}
              route={r}
              onLoad={onLoad}
              onDuplicate={onDuplicate}
              onRename={onRename}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={onCreate}
        className="w-full rounded-lg border border-dashed border-slate-600 text-slate-300 py-2.5 hover:border-sky-500 hover:text-sky-300 transition"
      >
        + צור מסלול חדש
      </button>
    </div>
  );
}
