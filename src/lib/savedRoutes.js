const STORAGE_KEY = 'mahir.savedRoutes.v1';

function readRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn('Failed to parse saved routes from localStorage:', e);
    return [];
  }
}

function saveAll(routes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
  } catch (e) {
    if (e && e.name === 'QuotaExceededError') {
      throw new Error('אחסון הדפדפן מלא. מחק כמה מסלולים שמורים כדי להמשיך.');
    }
    throw new Error('אירעה שגיאה בשמירת המסלול.');
  }
}

function newId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `r_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function loadAll() {
  return readRaw();
}

export function upsert(route) {
  const all = readRaw();
  const now = Date.now();
  const id = route.id || newId();
  const idx = all.findIndex((r) => r.id === id);
  const record = {
    id,
    title: route.title,
    origin: route.origin,
    stops: route.stops,
    roundTrip: route.roundTrip,
    createdAt: idx >= 0 ? all[idx].createdAt : now,
    updatedAt: now,
  };
  const next = idx >= 0 ? all.map((r, i) => (i === idx ? record : r)) : [record, ...all];
  saveAll(next);
  return record;
}

export function remove(id) {
  const next = readRaw().filter((r) => r.id !== id);
  saveAll(next);
}

export function rename(id, newTitle) {
  const next = readRaw().map((r) =>
    r.id === id ? { ...r, title: newTitle, updatedAt: Date.now() } : r
  );
  saveAll(next);
}

export function duplicate(id) {
  const all = readRaw();
  const original = all.find((r) => r.id === id);
  if (!original) return null;
  const now = Date.now();
  const copy = {
    ...original,
    id: newId(),
    title: `עותק של ${original.title}`,
    createdAt: now,
    updatedAt: now,
  };
  saveAll([copy, ...all]);
  return copy;
}
