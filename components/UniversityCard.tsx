import Link from "next/link";

import { CompareButton } from "@/components/CompareButton";
import { MajorRecord } from "@/types/admission";
import { getLatestScore } from "@/utils/admission";

export function UniversityCard({ major }: { major: MajorRecord }) {
  const latestScore = getLatestScore(major);

  return (
    <article className="group rounded-[30px] border border-white/60 bg-white/90 p-5 shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-brand-600">{major.universityName}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">{major.majorName}</h3>
          <p className="mt-2 text-sm text-slate-500">
            Mã ngành: <span className="font-semibold text-slate-700">{major.majorCode}</span> · {major.location}
          </p>
        </div>
        <div className="rounded-2xl bg-brand-50 px-4 py-3 text-right">
          <p className="text-xs uppercase tracking-[0.2em] text-brand-500">Điểm mới nhất</p>
          <p className="font-display text-3xl font-bold text-brand-700">{latestScore.toFixed(2)}</p>
        </div>
      </div>

      <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">{major.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {major.admissionCombinations.map((combination) => (
          <span
            key={combination}
            className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            {combination}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          href={`/nganh/${major.id}`}
          className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
        >
          Xem chi tiết
        </Link>
        <CompareButton id={major.id} />
      </div>
    </article>
  );
}
