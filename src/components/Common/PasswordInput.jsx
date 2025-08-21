import { useState } from "react";

export default function PasswordInput({ label, value, onChange, ...props }) {
  const [show, setShow] = useState(false);

  return (
    <label className="block mb-3">
      {label && <div className="text-xs text-slate-500 mb-1">{label}</div>}
      <div className="flex items-stretch rounded-xl border focus-within:ring-2 ring-black/10">
        <input
          {...props}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="flex-1 rounded-l-xl px-3 py-2 outline-none"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="px-3 rounded-r-xl border-l bg-white text-xs"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </label>
  );
}
