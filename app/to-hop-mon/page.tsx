import { CombinationSearch } from "@/components/CombinationSearch";

export default function ToHopMonPage() {
  return (
    <div className="space-y-8">
      <section className="max-w-3xl animate-fade-up">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Tổ hợp môn</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Danh sách tổ hợp xét tuyển đại học 2026.
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Khám phá tất cả các tổ hợp môn xét tuyển đại học 2026 - 2027, xem số trường và ngành áp dụng cho từng tổ hợp. Chọn nhanh theo môn bạn quan tâm để tìm khối phù hợp với năng lực của mình.
        </p>
      </section>

      <CombinationSearch />
    </div>
  );
}
