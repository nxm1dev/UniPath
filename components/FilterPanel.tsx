"use client";

import { SearchFilters } from "@/types/admission";
import { scoreRangeOptions } from "@/utils/admission";

type FilterPanelProps = {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  options: {
    universities: string[];
    majors: string[];
    locations: string[];
    combinations: string[];
  };
};

const selectClassName =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-brand-300 focus:ring-2 focus:ring-brand-100";

export function FilterPanel({ filters, onChange, options }: FilterPanelProps) {
  const updateField = (field: keyof SearchFilters, value: string) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <div className="rounded-[28px] border border-white/70 bg-white/90 p-4 shadow-card backdrop-blur sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">Bộ lọc thông minh</p>
          <p className="text-sm text-slate-500">Thu hẹp kết quả nhanh theo nhu cầu của bạn.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            onChange({
              keyword: filters.keyword,
              universityName: "",
              majorName: "",
              location: "",
              combination: "",
              scoreRange: ""
            })
          }
          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-200"
        >
          Xóa lọc
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <select
          value={filters.universityName}
          onChange={(event) => updateField("universityName", event.target.value)}
          className={selectClassName}
        >
          <option value="">Tất cả trường</option>
          {options.universities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={filters.majorName}
          onChange={(event) => updateField("majorName", event.target.value)}
          className={selectClassName}
        >
          <option value="">Tất cả ngành</option>
          {options.majors.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={filters.location}
          onChange={(event) => updateField("location", event.target.value)}
          className={selectClassName}
        >
          <option value="">Tất cả khu vực</option>
          {options.locations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={filters.combination}
          onChange={(event) => updateField("combination", event.target.value)}
          className={selectClassName}
        >
          <option value="">Tất cả tổ hợp</option>
          {options.combinations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={filters.scoreRange}
          onChange={(event) => updateField("scoreRange", event.target.value)}
          className={selectClassName}
        >
          {scoreRangeOptions.map((option) => (
            <option key={option.value || "all"} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
