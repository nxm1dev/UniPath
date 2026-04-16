import Link from "next/link";

import { SubjectCombination } from "@/types/admission";

export function CombinationCard({ combo }: { combo: SubjectCombination }) {
  const subjectColors = ["text-blue-600", "text-green-600", "text-purple-600"];

  return (
    <article className="group rounded-[28px] border border-white/60 bg-white/90 p-5 shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-xl font-bold text-white shadow-soft">
              {combo.code}
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">Khối {combo.code}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {combo.universityCount} trường · {combo.majorCount} ngành
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            {combo.subjects.map((subject, index) => (
              <div key={subject} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                <span className={`font-semibold ${subjectColors[index % subjectColors.length]}`}>
                  {subject}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          href={`/to-hop-mon?combo=${encodeURIComponent(combo.code)}`}
          className="flex-1 rounded-full bg-brand-500 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Xem ngành sử dụng
        </Link>
        <a
          href={combo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Nguồn ↗
        </a>
      </div>
    </article>
  );
}
