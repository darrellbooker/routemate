import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { SampleBanner } from "@/components/SampleBanner";
import "./globals.css";

export const metadata: Metadata = {
  title: "RouteMate",
  description: "Find route taxi and bus options around Kingston. Demo app with SAMPLE data.",
};

export const viewport: Viewport = { themeColor: "#0b0f0c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SampleBanner />
        <header className="site-header">
          <Link href="/" className="logo">
            Route<span>Mate</span>
          </Link>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
