"use client";

import { useMemo, useState } from "react";

import { EmptyState } from "@/components/EmptyState";
import { SearchBar } from "@/components/SearchBar";
import { AdmissionPlanCard } from "@/components/AdmissionPlanCard";
import { admissionPlans } from "@/data/admissionPlans";
import { AdmissionPlanFilters } from "@/types/admission";
import { provinceOptions, methodOptions, schoolTypeOptions } from "@/data/subjectCombinations";

const defaultFilters: AdmissionPlanFilters = {
  keyword: "",
  province: "",
  schoolType: "",
  method: "",
  majorCategory: "",
  combination: ""
};

const selectClassName =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-brand-300 focus:ring-2 focus:ring-brand-100";

export function AdmissionPlanSearch() {
  const [filters, setFilters] = useState<AdmissionPlanFilters>(defaultFilters);

  const updateField = (field: keyof AdmissionPlanFilters, value: string) => {
    setFilters({ ...filters, [field]: value });
  };

  const results = useMemo(() => {
    const keyword = filters.keyword.trim().toLowerCase();
    return admissionPlans.filter((plan) => {
      const matchesKeyword =
        !keyword ||
        plan.name.toLowerCase().includes(keyword) ||
        plan.slug.toLowerCase().includes(keyword);
      const matchesProvince = !filters.province || filters.province === "Toàn quốc" || plan.location.includes(filters.province.split(".")[0].trim());
      const matchesMethod = !filters.method || filters.method === "Tất cả phương thức" || plan.methods.some((m) => m.includes(filters.method.split(" ")[0]));
      return matchesKeyword && matchesProvince && matchesMethod;
    });
  }, [filters]);

  return (
    <div className="space-y-6">
      <SearchBar
        value={filters.keyword}
        onChange={(value) => updateField("keyword", value)}
        placeholder="Nhập tên trường, mã trường để tìm kiếm..."
      />

      <div className="rounded-[28px] border border-white/70 bg-white/90 p-4 shadow-card backdrop-blur sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">Bộ lọc đề án tuyển sinh</p>
            <p className="text-sm text-slate-500">Thu hẹp kết quả theo nhu cầu của bạn.</p>
          </div>
          <button
            type="button"
            onClick={() => setFilters(defaultFilters)}
            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-200"
          >
            Xóa lọc
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <select value={filters.province} onChange={(e) => updateField("province", e.target.value)} className={selectClassName}>
            {provinceOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          <select value={filters.method} onChange={(e) => updateField("method", e.target.value)} className={selectClassName}>
            {methodOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          <select value={filters.schoolType} onChange={(e) => updateField("schoolType", e.target.value)} className={selectClassName}>
            {schoolTypeOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <input
              value={filters.combination}
              onChange={(e) => updateField("combination", e.target.value)}
              placeholder="Mã tổ hợp (A00, D01...)"
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">Kết quả đề án tuyển sinh</h2>
            <p className="mt-1 text-sm text-slate-500">
              Tìm thấy <strong className="text-brand-700">{results.length}</strong> trường phù hợp với bộ lọc hiện tại.
            </p>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {results.map((plan) => (
              <AdmissionPlanCard key={plan.slug} plan={plan} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Chưa tìm thấy trường phù hợp"
            description="Thử thay đổi từ khóa tìm kiếm, khu vực hoặc phương thức xét tuyển để xem thêm kết quả."
            actionLabel="Xóa tất cả bộ lọc"
            onAction={() => setFilters(defaultFilters)}
          />
        )}
      </div>
    </div>
  );
}
