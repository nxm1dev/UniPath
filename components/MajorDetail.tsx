import Link from "next/link";

import { CompareButton } from "@/components/CompareButton";
import { ScoreTable } from "@/components/ScoreTable";
import { MajorRecord } from "@/types/admission";

export function MajorDetail({ major }: { major: MajorRecord }) {
  return (
    <div className="space-y-8">
      <section className="rounded-[34px] bg-white/90 p-6 shadow-card backdrop-blur sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
              {major.universityName}
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              {major.majorName}
            </h1>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              Ma nganh: <span className="font-semibold text-slate-700">{major.majorCode}</span> · Ma truong {" "}
              <span className="font-semibold text-slate-700">{major.universityCode}</span> · {major.location}
            </p>
          </div>
          <CompareButton id={major.id} />
        </div>

        <p className="mt-6 max-w-3xl text-base leading-7 text-slate-600">{major.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {major.admissionCombinations.map((combination) => (
            <span
              key={combination}
              className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700"
            >
              To hop {combination}
            </span>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6 rounded-[32px] bg-white/90 p-6 shadow-card backdrop-blur sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">Diem chuan 5 nam gan day</h2>
            <p className="mt-2 text-sm text-slate-500">So sanh xu huong diem de tham khao muc do canh tranh.</p>
          </div>
          <ScoreTable scores={major.scoresByYear} />
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] bg-white/90 p-6 shadow-card backdrop-blur">
            <h3 className="font-display text-xl font-semibold text-slate-900">Diem cong uu tien</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{major.priorityBonus}</p>
          </div>

          <div className="rounded-[32px] bg-white/90 p-6 shadow-card backdrop-blur">
            <h3 className="font-display text-xl font-semibold text-slate-900">Thong tin tuyen thang</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{major.directAdmission}</p>
          </div>

          <div className="rounded-[32px] bg-gradient-to-br from-sky to-mint p-6 shadow-card">
            <h3 className="font-display text-xl font-semibold text-slate-900">Ghi chu quan trong</h3>
            <p className="mt-3 text-sm leading-6 text-slate-700">{major.notes}</p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/tra-cuu"
          className="rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
        >
          Quay lai trang tra cuu
        </Link>
        <Link
          href="/so-sanh"
          className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Xem danh sach so sanh
        </Link>
      </div>
    </div>
  );
}
