import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "ママルーレット",
  description: "今日の献立とお掃除、ルーレットにおまかせ！",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-dvh bg-[var(--background)]">
        <main className="max-w-md mx-auto">{children}</main>
        <Navigation />
      </body>
    </html>
  );
}
