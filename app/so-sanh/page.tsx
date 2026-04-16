"use client";

import { CompareTable } from "@/components/CompareTable";
import { EmptyState } from "@/components/EmptyState";
import { useCompare } from "@/components/CompareProvider";
import { majors } from "@/data/majors";

export default function ComparePage() {
  const { comparedIds, clearCompare, removeFromCompare } = useCompare();
  const selectedMajors = majors.filter((item) => comparedIds.includes(item.id));

  return (
    <div className="space-y-8">
      <section className="max-w-3xl animate-fade-up">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Trang so sánh</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Đặt 2 hoặc 3 lựa chọn cạnh nhau để dễ đối chiếu.
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          So sánh thông tin trong cùng một bảng giúp bạn nhìn rõ sự khác nhau về điểm chuẩn, tổ hợp, ưu tiên và tuyển thẳng.
        </p>
      </section>

      {selectedMajors.length > 0 ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-white/90 p-4 shadow-card backdrop-blur sm:p-5">
            <div className="flex flex-wrap gap-2">
              {selectedMajors.map((major) => (
                <button
                  key={major.id}
                  type="button"
                  onClick={() => removeFromCompare(major.id)}
                  className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
                >
                  {major.majorName} ×
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={clearCompare}
              className="rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-200"
            >
              Xóa danh sách so sánh
            </button>
          </div>

          <CompareTable majors={selectedMajors} />
        </>
      ) : (
        <EmptyState
          title="Bạn chưa chọn mục nào để so sánh"
          description="Hãy vào trang tra cứu hoặc trang chi tiết, nhấn 'Thêm vào so sánh' để tạo bảng đối chiếu cho riêng mình."
        />
      )}
    </div>
  );
}
