import Link from "next/link";

import { HeroSearch } from "@/components/HeroSearch";
import { UniversityCard } from "@/components/UniversityCard";
import { featuredMajorIds } from "@/data/majors";
import { getFeaturedMajors } from "@/utils/admission";

const features = [
  {
    title: "Tra cuu truong va nganh",
    description: "Tim nhanh thong tin theo ten truong, nganh hoc hoac ma nganh chi trong vai giay.",
    tone: "from-sky to-white"
  },
  {
    title: "Xem to hop xet tuyen",
    description: "Kiem tra ngay to hop mon phu hop de len ke hoach hoc tap sat muc tieu hon.",
    tone: "from-mint to-white"
  },
  {
    title: "Theo doi diem chuan nhieu nam",
    description: "So sanh xu huong diem 5 nam gan day de danh gia muc do canh tranh.",
    tone: "from-gold to-white"
  },
  {
    title: "Xem diem cong uu tien",
    description: "Tong hop thong tin uu tien de ban khong bo sot loi the quan trong khi xet tuyen.",
    tone: "from-coral to-white"
  },
  {
    title: "Tim hieu dien tuyen thang",
    description: "Nhin ro cac nhom doi tuong va thanh tich duoc uu tien hoac xet tuyen thang.",
    tone: "from-sky to-white"
  },
  {
    title: "So sanh lua chon",
    description: "Dat 2-3 nganh canh nhau de doi chieu thong tin, giup chon huong di phu hop hon.",
    tone: "from-mint to-white"
  }
];

const featuredMajors = getFeaturedMajors(featuredMajorIds);

export default function HomePage() {
  return (
    <div className="space-y-12 lg:space-y-16">
      <section className="relative overflow-hidden rounded-[40px] border border-white/70 bg-white/75 p-6 shadow-soft backdrop-blur sm:p-8 lg:p-10">
        <div className="absolute right-0 top-0 h-48 w-48 -translate-y-10 translate-x-10 rounded-full bg-coral/60 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-52 w-52 -translate-x-10 translate-y-10 rounded-full bg-sky/80 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="animate-fade-up">
            <span className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
              Nen tang tham khao tuyen sinh cho hoc sinh THPT
            </span>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              UniPath giup ban tim nhanh truong, nganh va diem chuan trong mot noi.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Khong can mo qua nhieu tab. UniPath tong hop thong tin tuyen sinh quan trong de ban de dang doi chieu,
              loc nhanh va chon ra huong di phu hop voi minh.
            </p>

            <HeroSearch />

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/tra-cuu"
                className="rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
              >
                Bat dau tra cuu
              </Link>
              <Link
                href="/so-sanh"
                className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5"
              >
                Den trang so sanh
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                ["10+", "Nganh mau"],
                ["5", "Truong tieu bieu"],
                ["5 nam", "Diem chuan tham khao"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-[28px] bg-white/85 p-4 shadow-card">
                  <p className="font-display text-3xl font-bold text-slate-900">{value}</p>
                  <p className="mt-1 text-sm text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-bg relative rounded-[36px] border border-white/70 bg-white/70 p-5 shadow-card animate-float">
            <div className="rounded-[28px] bg-white p-5 shadow-card">
              <p className="text-sm font-semibold text-brand-600">Tim kiem nhanh</p>
              <div className="mt-4 rounded-[26px] border border-slate-200 px-4 py-4 text-sm text-slate-500">
                Thu tim: Cong nghe thong tin, Marketing, Dai hoc Bach khoa...
              </div>
              <div className="mt-5 space-y-3">
                {[
                  "Xem diem chuan tu 2021 den 2025",
                  "Loc theo A00, A01, D01",
                  "Them nganh vao danh sach so sanh"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Tinh nang noi bat</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Don gian de dung, de ra quyet dinh hon.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className={`rounded-[30px] border border-white/70 bg-gradient-to-br ${feature.tone} p-6 shadow-card animate-fade-up`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-lg text-brand-600 shadow-sm">
                {index + 1}
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Goi y hom nay</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">Mot vai nganh duoc quan tam nhieu</h2>
          </div>
          <Link href="/tra-cuu" className="text-sm font-semibold text-brand-600">
            Xem toan bo danh sach →
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {featuredMajors.map((major) => (
            <UniversityCard key={major.id} major={major} />
          ))}
        </div>
      </section>
    </div>
  );
}
