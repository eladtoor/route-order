export default function RoundTripToggle({ value, onChange }) {
  return (
    <label className="flex items-center justify-between gap-3 bg-slate-900/40 border border-slate-700 rounded-lg px-3 py-3 cursor-pointer">
      <span className="text-sm text-slate-200">סיום בנקודת ההתחלה (חזרה הביתה)</span>
      <span
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
          value ? 'bg-sky-500' : 'bg-slate-600'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
            value ? '-translate-x-5' : '-translate-x-0.5'
          }`}
        />
      </span>
    </label>
  );
}
