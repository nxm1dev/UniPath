import { SearchPageContent } from "@/components/SearchPageContent";

type SearchPageProps = {
  searchParams?: {
    q?: string;
  };
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <div className="space-y-8">
      <section className="max-w-3xl animate-fade-up">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Tra cứu điểm chuẩn</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Tìm trường và ngành phù hợp với mục tiêu của bạn.
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Nhập tên trường, tên ngành hoặc dùng bộ lọc để thu hẹp danh sách. UniPath sẽ cập nhật kết quả ngay khi bạn thao tác.
        </p>
      </section>

      <SearchPageContent initialKeyword={searchParams?.q ?? ""} />
    </div>
  );
}
