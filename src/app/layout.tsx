import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navigation } from "@/components/navigation/Navigation";
import { SITE } from "@/lib/constants/site";
import "./globals.css";

export const metadata: Metadata = { title: `${SITE.name} | ${SITE.title}` };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-navy text-slate-100 antialiased">
        <Navigation />
        <main className="mx-auto max-w-4xl px-6 py-12">{children}</main>
      </body>
    </html>
  );
}
