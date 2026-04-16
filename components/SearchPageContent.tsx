"use client";

import { useEffect, useMemo, useState } from "react";

import { EmptyState } from "@/components/EmptyState";
import { FilterPanel } from "@/components/FilterPanel";
import { SearchBar } from "@/components/SearchBar";
import { UniversityCard } from "@/components/UniversityCard";
import { majors } from "@/data/majors";
import { SearchFilters } from "@/types/admission";
import {
  combinationOptions,
  defaultFilters,
  filterMajors,
  locationOptions,
  majorOptions,
  universityOptions
} from "@/utils/admission";

const skeletonItems = Array.from({ length: 3 }, (_, index) => index);

export function SearchPageContent({ initialKeyword = "" }: { initialKeyword?: string }) {
  const initialFilters = { ...defaultFilters, keyword: initialKeyword };
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [visibleFilters, setVisibleFilters] = useState<SearchFilters>(initialFilters);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timeout = window.setTimeout(() => {
      setVisibleFilters(filters);
      setIsLoading(false);
    }, 220);

    return () => window.clearTimeout(timeout);
  }, [filters]);

  const results = useMemo(() => filterMajors(majors, visibleFilters), [visibleFilters]);

  return (
    <div className="space-y-6">
      <div className="animate-fade-up space-y-4">
        <SearchBar value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} />
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          options={{
            universities: universityOptions,
            majors: majorOptions,
            locations: locationOptions,
            combinations: combinationOptions
          }}
        />
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">Kết quả tra cứu</h2>
            <p className="mt-1 text-sm text-slate-500">
              {results.length} lựa chọn phù hợp được tìm thấy từ bộ lọc hiện tại.
            </p>
          </div>
          <p className="rounded-full bg-white/80 px-4 py-2 text-sm text-slate-500 shadow-sm">
            Gõ tới đâu, lọc tới đó.
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {skeletonItems.map((item) => (
              <div
                key={item}
                className="h-72 animate-pulse-soft rounded-[30px] border border-white/60 bg-white/70 shadow-card"
              />
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {results.map((major) => (
              <UniversityCard key={major.id} major={major} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Chưa tìm thấy kết quả phù hợp"
            description="Bạn thử đổi từ khóa, chọn tổ hợp khác hoặc mở rộng mức điểm để xem thêm lựa chọn gần nhất."
            actionLabel="Xóa tất cả bộ lọc"
            onAction={() => setFilters(defaultFilters)}
          />
        )}
      </section>
    </div>
  );
}
