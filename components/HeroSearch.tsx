"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { SearchBar } from "@/components/SearchBar";

export function HeroSearch() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");

  return (
    <div className="mt-8 max-w-2xl space-y-3">
      <SearchBar
        value={keyword}
        onChange={setKeyword}
        placeholder="Thử tìm: Đại học Bách Khoa, Marketing, Công nghệ thông tin..."
      />
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <button
          type="button"
          onClick={() => router.push(`/tra-cuu${keyword ? `?q=${encodeURIComponent(keyword)}` : ""}`)}
          className="rounded-full bg-brand-500 px-5 py-3 font-semibold text-white transition hover:bg-brand-600"
        >
          Tim nhanh ngay
        </button>
        <span>Ban co the go ten truong, nganh hoac ma nganh.</span>
      </div>
    </div>
  );
}
