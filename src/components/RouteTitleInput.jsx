export default function RouteTitleInput({ value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-300">שם המסלול</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="לדוגמה: סופ״ש בצפון"
        className="w-full rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2.5 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
      />
    </div>
  );
}
