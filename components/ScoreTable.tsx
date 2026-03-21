import { ScoreByYear } from "@/types/admission";

export function ScoreTable({ scores }: { scores: ScoreByYear[] }) {
  const sortedScores = [...scores].sort((a, b) => a.year - b.year);

  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-card">
      <table className="min-w-full text-left text-sm text-slate-600">
        <thead className="bg-slate-50 text-slate-900">
          <tr>
            <th className="px-5 py-4 font-semibold">Nam</th>
            <th className="px-5 py-4 font-semibold">Diem chuan</th>
            <th className="px-5 py-4 font-semibold">Nhan xet nhanh</th>
          </tr>
        </thead>
        <tbody>
          {sortedScores.map((score, index) => {
            const previous = sortedScores[index - 1]?.score;
            const trend = previous
              ? score.score > previous
                ? "Tang nhe"
                : score.score < previous
                  ? "Giam nhe"
                  : "On dinh"
              : "Moc tham khao";

            return (
              <tr key={score.year} className="border-t border-slate-100">
                <td className="px-5 py-4 font-medium text-slate-900">{score.year}</td>
                <td className="px-5 py-4">{score.score.toFixed(2)}</td>
                <td className="px-5 py-4">{trend}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
