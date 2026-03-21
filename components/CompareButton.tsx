"use client";

import { useMemo } from "react";

import { useCompare } from "@/components/CompareProvider";

type CompareButtonProps = {
  id: string;
};

export function CompareButton({ id }: CompareButtonProps) {
  const { comparedIds, toggleCompare, isCompared } = useCompare();
  const active = isCompared(id);

  const label = useMemo(() => {
    if (active) return "Da them so sanh";
    if (comparedIds.length >= 3) return "Them se thay muc cu";
    return "Them vao so sanh";
  }, [active, comparedIds.length]);

  return (
    <button
      type="button"
      onClick={() => toggleCompare(id)}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active
          ? "bg-brand-100 text-brand-700"
          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
      }`}
    >
      {label}
    </button>
  );
}
