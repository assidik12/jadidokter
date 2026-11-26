import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AnatomiQuest 3D — Game Edukasi Anatomi Pra-Kedokteran",
  description:
    "Platform belajar anatomi tubuh manusia 3D interaktif berbahasa Indonesia untuk siswa SMP dan SMA persiapan Fakultas Kedokteran.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line bg-cream px-6 py-3 text-center text-xs text-muted">
          <p>
            AnatomiQuest 3D — Untuk tujuan edukasi pra-kedokteran, bukan alat
            diagnosis medis.
          </p>
        </footer>
      </body>
    </html>
  );
}
