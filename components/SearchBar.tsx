"use client";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  compact?: boolean;
};

export function SearchBar({
  value,
  onChange,
  placeholder = "Tim theo ten truong, nganh hoac ma nganh...",
  compact = false
}: SearchBarProps) {
  return (
    <div
      className={`flex items-center gap-3 rounded-[28px] border border-white/70 bg-white/90 px-4 shadow-card backdrop-blur ${
        compact ? "py-3" : "py-4"
      }`}
    >
      <span className="text-xl text-brand-500">⌕</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 sm:text-base"
      />
    </div>
  );
}
