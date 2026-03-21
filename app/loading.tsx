export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="rounded-[32px] bg-white/80 px-8 py-6 text-center shadow-card backdrop-blur">
        <div className="mx-auto h-12 w-12 animate-pulse rounded-full bg-brand-100" />
        <p className="mt-4 font-display text-2xl font-semibold text-slate-900">UniPath dang tai du lieu</p>
        <p className="mt-2 text-sm text-slate-500">Cho ban mot chut nhe, thong tin dang duoc sap xep.</p>
      </div>
    </div>
  );
}
