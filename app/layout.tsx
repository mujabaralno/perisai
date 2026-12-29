import type { Metadata } from "next";
import { Caveat, Wix_Madefor_Display } from "next/font/google";
import "./globals.css";

const wix = Wix_Madefor_Display({
  variable: "--font-wix",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Perisai — aduan layanan kampus",
  description:
    "Perisai — Pelaporan, Edukasi, dan Respons Cepat Insan Akademik. Ruang aman untuk melapor dan memantau laporan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${wix.variable} ${caveat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#fafafa] text-[#0d0f14]">
        {children}
      </body>
    </html>
  );
}
