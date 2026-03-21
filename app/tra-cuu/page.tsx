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
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Trang tra cuu</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Tim truong va nganh phu hop voi muc tieu cua ban.
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Nhap ten truong, ten nganh hoac dung bo loc de thu hep danh sach. UniPath se cap nhat ket qua ngay khi ban thao tac.
        </p>
      </section>

      <SearchPageContent initialKeyword={searchParams?.q ?? ""} />
    </div>
  );
}
