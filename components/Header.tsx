"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useCompare } from "@/components/CompareProvider";

const navItems = [
  { href: "/", label: "Trang chủ" },
  { href: "/tra-cuu", label: "Tra cứu điểm chuẩn" },
  { href: "/de-an", label: "Đề án tuyển sinh" },
  { href: "/to-hop-mon", label: "Tổ hợp môn" },
  { href: "/so-sanh", label: "So sánh" }
];

const secondaryNav = [
  { href: "/gioi-thieu", label: "Giới thiệu" }
];

export function Header() {
  const pathname = usePathname();
  const { comparedIds } = useCompare();

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-bold text-white shadow-soft transition-transform duration-300 group-hover:-translate-y-0.5">
            U
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-slate-900">UniPath</p>
            <p className="text-sm text-slate-500">Tra cứu tuyển sinh dễ hơn</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 xl:flex">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-brand-100 text-brand-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {secondaryNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-brand-100 text-brand-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/so-sanh"
          className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:-translate-y-0.5 hover:bg-brand-100"
        >
          So sánh
          <span className="rounded-full bg-white px-2 py-0.5 text-xs text-brand-700 shadow-sm">
            {comparedIds.length}
          </span>
        </Link>
      </div>

      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-4 md:hidden sm:px-6 lg:px-8">
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-brand-100 text-brand-700"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
