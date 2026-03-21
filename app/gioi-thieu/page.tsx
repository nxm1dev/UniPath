import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
      <section className="rounded-[34px] bg-white/90 p-6 shadow-card backdrop-blur sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Ve UniPath</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Mot noi de hoc sinh THPT tra cuu va dinh huong de hon.
        </h1>
        <p className="mt-5 text-base leading-8 text-slate-600">
          UniPath duoc tao ra voi muc tieu giup ban khong phai tim kiem thong tin tuyen sinh tu nhieu nguon roi rac. Thay vi
          mat thoi gian tong hop thu cong, ban co the tim truong, nganh, diem chuan, diem cong uu tien va dien tuyen thang ngay
          tren cung mot website.
        </p>
        <p className="mt-4 text-base leading-8 text-slate-600">
          San pham huu ich nhat khi ban dang can thu hep lua chon, doi chieu nhieu nganh hoac muon nhin ro xu huong diem chuan de
          dat muc tieu phu hop voi nang luc cua minh.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            "Tra cuu thong tin ro rang, de hieu",
            "So sanh 2-3 lua chon tren cung mot man hinh",
            "Dung du lieu mau, san sang mo rong sang API that",
            "Toi uu cho ca dien thoai va may tinh"
          ].map((item) => (
            <div key={item} className="rounded-[24px] bg-slate-50 p-4 text-sm font-medium text-slate-700">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="rounded-[34px] bg-gradient-to-br from-sky via-white to-mint p-6 shadow-card sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-slate-900">UniPath ho tro ban nhu the nao?</h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-slate-700">
            <p>Giup ban nhin nhanh muc diem tham khao cua tung nganh trong nhieu nam.</p>
            <p>Cho phep loc theo to hop, truong, nganh va khu vuc de bot bi roi khi tim kiem.</p>
            <p>Ho tro so sanh de chon ra phuong an phu hop voi so thich va muc tieu cua ban.</p>
          </div>
        </div>

        <div className="rounded-[34px] bg-white/90 p-6 shadow-card backdrop-blur sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-slate-900">San sang bat dau?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Hay thu tim nganh ban quan tam, xem diem chuan va them vao so sanh de co goc nhin ro hon truoc khi ra quyet dinh.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/tra-cuu"
              className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Di den trang tra cuu
            </Link>
            <Link
              href="/so-sanh"
              className="rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
            >
              Xem trang so sanh
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
