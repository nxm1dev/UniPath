"use client";

import { useMemo, useState } from "react";

import { EmptyState } from "@/components/EmptyState";
import { SearchBar } from "@/components/SearchBar";
import { CombinationCard } from "@/components/CombinationCard";
import { subjectCombinations } from "@/data/subjectCombinations";

export function CombinationSearch() {
  const [keyword, setKeyword] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const allSubjects = useMemo(() => {
    const set = new Set<string>();
    subjectCombinations.forEach((c) => c.subjects.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, []);

  const toggleSubject = (subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : prev.length < 3 ? [...prev, subject] : prev
    );
  };

  const results = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return subjectCombinations.filter((c) => {
      const matchesKeyword =
        !kw || c.code.toLowerCase().includes(kw) || c.subjects.some((s) => s.toLowerCase().includes(kw));
      const matchesSubjects =
        selectedSubjects.length === 0 || selectedSubjects.every((s) => c.subjects.includes(s));
      return matchesKeyword && matchesSubjects;
    });
  }, [keyword, selectedSubjects]);

  return (
    <div className="space-y-6">
      <SearchBar
        value={keyword}
        onChange={setKeyword}
        placeholder="Nhập mã khối (A00, D01...) hoặc tên môn để tìm..."
      />

      <div className="rounded-[28px] border border-white/70 bg-white/90 p-5 shadow-card backdrop-blur">
        <div className="mb-4">
          <p className="text-sm font-semibold text-slate-900">Chọn nhanh theo môn quan tâm</p>
          <p className="mt-1 text-sm text-slate-500">Chọn tối đa 3 môn để tìm khối phù hợp. Tối đa 3 môn.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {allSubjects.map((subject) => {
            const active = selectedSubjects.includes(subject);
            return (
              <button
                key={subject}
                type="button"
                onClick={() => toggleSubject(subject)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-brand-500 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {subject}
              </button>
            );
          })}
        </div>
        {selectedSubjects.length > 0 && (
          <div className="mt-4 flex items-center gap-3">
            <span className="text-sm text-slate-500">Đã chọn: </span>
            {selectedSubjects.map((s) => (
              <span key={s} className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                {s}
              </span>
            ))}
            <button
              type="button"
              onClick={() => setSelectedSubjects([])}
              className="text-sm text-brand-600 hover:underline"
            >
              Xóa
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900">Danh sách tổ hợp xét tuyển</h2>
          <p className="mt-1 text-sm text-slate-500">
            <strong className="text-brand-700">{results.length}</strong> tổ hợp phù hợp
            {selectedSubjects.length > 0 && ` với khối chứa: ${selectedSubjects.join(", ")}`}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {results.map((combo) => (
              <CombinationCard key={combo.code} combo={combo} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Chưa có tổ hợp phù hợp"
            description="Thử thay đổi từ khóa hoặc môn đã chọn để tìm thấy tổ hợp xét tuyển phù hợp."
            actionLabel="Đặt lại bộ lọc"
            onAction={() => { setKeyword(""); setSelectedSubjects([]); }}
          />
        )}
      </div>
    </div>
  );
}
