import { AdmissionPlanSearch } from "@/components/AdmissionPlanSearch";

export default function DeAnPage() {
  return (
    <div className="space-y-8">
      <section className="max-w-3xl animate-fade-up">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Tra cứu đề án</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Tra cứu đề án tuyển sinh 2026.
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Tìm hiểu chi tiết phương thức xét tuyển, chỉ tiêu và thông tin tuyển sinh của các trường đại học trên toàn quốc. Dữ liệu được cập nhật theo thông báo tuyển sinh chính thức của từng trường.
        </p>
      </section>

      <AdmissionPlanSearch />
    </div>
  );
}
