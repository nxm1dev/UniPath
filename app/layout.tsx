import type { Metadata } from "next";
import { Be_Vietnam_Pro, Space_Grotesk } from "next/font/google";

import { CompareProvider } from "@/components/CompareProvider";
import { Header } from "@/components/Header";

import "./globals.css";

const bodyFont = Be_Vietnam_Pro({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"]
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"]
});

export const metadata: Metadata = {
  title: "UniPath",
  description: "Website tra cuu thong tin tuyen sinh dai hoc cho hoc sinh THPT tai Viet Nam."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={`${bodyFont.variable} ${displayFont.variable} bg-sand font-sans text-ink`}>
        <CompareProvider>
          <div className="min-h-screen bg-hero-glow">
            <Header />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">{children}</main>
          </div>
        </CompareProvider>
      </body>
    </html>
  );
}
