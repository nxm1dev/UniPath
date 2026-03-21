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
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Trang so sanh</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Dat 2 hoac 3 lua chon canh nhau de de doi chieu.
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          So sanh thong tin trong cung mot bang giup ban nhin ro su khac nhau ve diem chuan, to hop, uu tien va tuyen thang.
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
              Xoa danh sach so sanh
            </button>
          </div>

          <CompareTable majors={selectedMajors} />
        </>
      ) : (
        <EmptyState
          title="Ban chua chon muc nao de so sanh"
          description="Hay vao trang tra cuu hoac trang chi tiet, nhan 'Them vao so sanh' de tao bang doi chieu cho rieng minh."
        />
      )}
    </div>
  );
}
