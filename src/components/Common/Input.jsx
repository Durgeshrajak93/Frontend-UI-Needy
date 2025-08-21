export default function Input({ label, textarea, ...props }) {
  return (
    <label className="block mb-3">
      {label && <div className="text-xs text-slate-500 mb-1">{label}</div>}
      {textarea ? (
        <textarea
          {...props}
          onChange={(e) => props.onChange?.(e.target.value)}
          className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 ring-black/10 min-h-24"
        />
      ) : (
        <input
          {...props}
          onChange={(e) => props.onChange?.(e.target.value)}
          className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 ring-black/10"
        />
      )}
    </label>
  );
}
