import Link from "next/link";

import { MajorRecord } from "@/types/admission";

const rowClassName = "grid gap-4 border-t border-slate-100 px-4 py-4 sm:grid-cols-[180px_repeat(var(--cols),minmax(0,1fr))] sm:px-6";

export function CompareTable({ majors }: { majors: MajorRecord[] }) {
  return (
    <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white/90 shadow-card backdrop-blur">
      <div
        className="grid gap-4 bg-slate-50 px-4 py-4 sm:grid-cols-[180px_repeat(var(--cols),minmax(0,1fr))] sm:px-6"
        style={{ ["--cols" as string]: majors.length }}
      >
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Tiêu chí</div>
        {majors.map((major) => (
          <div key={major.id} className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-sm font-medium text-brand-600">{major.universityName}</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">{major.majorName}</h3>
            <Link href={`/nganh/${major.id}`} className="mt-3 inline-block text-sm font-semibold text-brand-600">
              Xem chi tiết
            </Link>
          </div>
        ))}
      </div>

      <div style={{ ["--cols" as string]: majors.length }}>
        <div className={rowClassName}>
          <div className="text-sm font-semibold text-slate-900">Trường</div>
          {majors.map((major) => (
            <div key={major.id} className="text-sm leading-6 text-slate-600">{major.universityName}</div>
          ))}
        </div>
        <div className={rowClassName}>
          <div className="text-sm font-semibold text-slate-900">Ngành</div>
          {majors.map((major) => (
            <div key={major.id} className="text-sm leading-6 text-slate-600">{major.majorName}</div>
          ))}
        </div>
        <div className={rowClassName}>
          <div className="text-sm font-semibold text-slate-900">Mã ngành</div>
          {majors.map((major) => (
            <div key={major.id} className="text-sm leading-6 text-slate-600">{major.majorCode}</div>
          ))}
        </div>
        <div className={rowClassName}>
          <div className="text-sm font-semibold text-slate-900">Tổ hợp</div>
          {majors.map((major) => (
            <div key={major.id} className="flex flex-wrap gap-2 text-sm leading-6 text-slate-600">
              {major.admissionCombinations.map((combination) => (
                <span key={combination} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {combination}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className={rowClassName}>
          <div className="text-sm font-semibold text-slate-900">Điểm chuẩn các năm</div>
          {majors.map((major) => (
            <div key={major.id} className="space-y-2 text-sm leading-6 text-slate-600">
              {major.scoresByYear.map((score) => (
                <div key={score.year} className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3 py-2">
                  <span>{score.year}</span>
                  <span className="font-semibold text-slate-900">{score.score.toFixed(2)}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className={rowClassName}>
          <div className="text-sm font-semibold text-slate-900">Điểm cộng ưu tiên</div>
          {majors.map((major) => (
            <div key={major.id} className="text-sm leading-6 text-slate-600">{major.priorityBonus}</div>
          ))}
        </div>
        <div className={rowClassName}>
          <div className="text-sm font-semibold text-slate-900">Tuyển thẳng</div>
          {majors.map((major) => (
            <div key={major.id} className="text-sm leading-6 text-slate-600">{major.directAdmission}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
