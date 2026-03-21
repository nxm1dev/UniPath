import { notFound } from "next/navigation";

import { EmptyState } from "@/components/EmptyState";
import { MajorDetail } from "@/components/MajorDetail";
import { UniversityCard } from "@/components/UniversityCard";
import { getMajorById, getRelatedMajors } from "@/utils/admission";

type MajorDetailPageProps = {
  params: {
    id: string;
  };
};

export default function MajorDetailPage({ params }: MajorDetailPageProps) {
  const major = getMajorById(params.id);

  if (!major) {
    notFound();
  }

  const relatedMajors = getRelatedMajors(major);

  return (
    <div className="space-y-10">
      <MajorDetail major={major} />

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-3xl font-semibold text-slate-900">Ban co the xem them</h2>
          <p className="mt-2 text-sm text-slate-500">Nhung nganh khac tai cung khu vuc de de doi chieu.</p>
        </div>

        {relatedMajors.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-3">
            {relatedMajors.map((item) => (
              <UniversityCard key={item.id} major={item} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Chua co goi y lien quan"
            description="Du lieu mau hien tai dang o muc co ban. Ban co the them nhieu nganh hon sau nay rat de dang."
          />
        )}
      </section>
    </div>
  );
}
