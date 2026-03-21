import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="max-w-xl rounded-[32px] bg-white/90 p-8 text-center shadow-card backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Khong tim thay</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-slate-900">Nganh ban tim hien chua co trong du lieu mau</h1>
        <p className="mt-4 text-sm leading-6 text-slate-500">
          Ban hay quay lai trang tra cuu de xem cac nganh dang duoc ho tro tren UniPath.
        </p>
        <Link
          href="/tra-cuu"
          className="mt-6 inline-flex rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Ve trang tra cuu
        </Link>
      </div>
    </div>
  );
}
