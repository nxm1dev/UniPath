import Link from "next/link";

import { UniversityAdmission } from "@/types/admission";

export function AdmissionPlanCard({ plan }: { plan: UniversityAdmission }) {
  const methodColors: Record<string, string> = {
    "Xét điểm thi THPT": "bg-brand-50 text-brand-700",
    "Xét ĐGNL": "bg-mint text-green-800",
    "Xét ĐGTD": "bg-sky text-blue-800",
    "Xét học bạ": "bg-gold text-amber-800",
    "Xét chứng chỉ quốc tế": "bg-coral text-red-800",
    "Xét tuyển kết hợp": "bg-purple-50 text-purple-800",
    "Tuyển thẳng": "bg-green-50 text-green-800"
  };

  return (
    <article className="group rounded-[30px] border border-white/60 bg-white/90 p-5 shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-brand-600 truncate">{plan.name}</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">{plan.name}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span className="flex items-center gap-1">📍 {plan.location}</span>
            <span className="text-slate-300">•</span>
            <span>Năm {plan.year}</span>
            {plan.quota > 0 && (
              <>
                <span className="text-slate-300">•</span>
                <span className="font-medium text-slate-700">{plan.quota.toLocaleString()} chỉ tiêu</span>
              </>
            )}
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-sky to-mint px-4 py-3 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-brand-500">Phương thức</p>
          <p className="font-display text-2xl font-bold text-brand-700">{plan.methods.length}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {plan.methods.map((method) => {
          const colorClass = Object.entries(methodColors).find(([key]) => method.includes(key.split(" ")[0]))?.[1] ?? "bg-slate-100 text-slate-700";
          return (
            <span key={method} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${colorClass}`}>
              {method}
            </span>
          );
        })}
      </div>

      <div className="mt-6">
        <Link
          href={`https://diemthi.tuyensinh247.com/de-an-tuyen-sinh/${plan.slug}.html`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
        >
          Xem chi tiết đề án
          <span>↗</span>
        </Link>
      </div>
    </article>
  );
}
