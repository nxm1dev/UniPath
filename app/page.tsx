import Link from "next/link";

import { HeroSearch } from "@/components/HeroSearch";
import { UniversityCard } from "@/components/UniversityCard";
import { featuredMajorIds } from "@/data/majors";
import { getFeaturedMajors } from "@/utils/admission";

const features = [
  {
    title: "Tra cứu điểm chuẩn",
    description: "Tìm nhanh điểm chuẩn theo tên trường, ngành hoặc mã ngành chỉ trong vài giây.",
    tone: "from-sky to-white",
    href: "/tra-cuu"
  },
  {
    title: "Xem tổ hợp xét tuyển",
    description: "Kiểm tra ngay tổ hợp môn phù hợp để lên kế hoạch học tập sát mục tiêu hơn.",
    tone: "from-mint to-white",
    href: "/to-hop-mon"
  },
  {
    title: "Tra cứu đề án tuyển sinh",
    description: "Nắm rõ phương thức xét tuyển, chỉ tiêu và thông tin tuyển sinh của từng trường.",
    tone: "from-gold to-white",
    href: "/de-an"
  },
  {
    title: "Theo dõi điểm chuẩn nhiều năm",
    description: "So sánh xu hướng điểm 5 năm gần đây để đánh giá mức độ cạnh tranh.",
    tone: "from-coral to-white",
    href: "/tra-cuu"
  },
  {
    title: "Xem điểm cộng ưu tiên & tuyển thẳng",
    description: "Tổng hợp thông tin ưu tiên để bạn không bỏ sót lợi thế quan trọng khi xét tuyển.",
    tone: "from-sky to-white",
    href: "/tra-cuu"
  },
  {
    title: "So sánh lựa chọn",
    description: "Đặt 2-3 ngành cạnh nhau để đối chiếu thông tin, giúp chọn hướng đi phù hợp hơn.",
    tone: "from-mint to-white",
    href: "/so-sanh"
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
              Nền tảng tham khảo tuyển sinh cho học sinh THPT
            </span>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              UniPath giúp bạn tìm nhanh trường, ngành và điểm chuẩn trong một nơi.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Không cần mở quá nhiều tab. UniPath tổng hợp thông tin tuyển sinh quan trọng để bạn dễ dàng đối chiếu,
              lọc nhanh và chọn ra hướng đi phù hợp với mình.
            </p>

            <HeroSearch />

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/tra-cuu"
                className="rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
              >
                Bắt đầu tra cứu
              </Link>
              <Link
                href="/de-an"
                className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5"
              >
                Xem đề án tuyển sinh
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                ["35+", "Ngành mẫu"],
                ["30", "Trường tiêu biểu"],
                ["5 năm", "Điểm chuẩn tham khảo"]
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
              <p className="text-sm font-semibold text-brand-600">Tìm kiếm nhanh</p>
              <div className="mt-4 rounded-[26px] border border-slate-200 px-4 py-4 text-sm text-slate-500">
                Thử tìm: Công nghệ thông tin, Marketing, Bách Khoa Hà Nội...
              </div>
              <div className="mt-5 space-y-3">
                {[
                  "Xem điểm chuẩn từ 2021 - 2025",
                  "Lọc theo A00, A01, D01",
                  "Thêm ngành vào danh sách so sánh"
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
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Tính năng nổi bật</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Đơn giản để dùng, dễ ra quyết định hơn.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <Link key={feature.title} href={feature.href || "/tra-cuu"}>
              <article
                className={`rounded-[30px] border border-white/70 bg-gradient-to-br ${feature.tone} p-6 shadow-card animate-fade-up cursor-pointer transition hover:-translate-y-1 hover:shadow-soft`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-lg text-brand-600 shadow-sm">
                  {index + 1}
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Gợi ý hôm nay</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">Một vài ngành được quan tâm nhiều</h2>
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
