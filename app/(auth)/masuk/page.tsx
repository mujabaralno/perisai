import type { Metadata } from "next";
import Link from "next/link";
import { AuthArtPanel } from "@/components/auth/AuthArtPanel";
import { LoginForm } from "@/components/auth/LoginForm";
import { Logo } from "@/components/shared/Logo";

export const metadata: Metadata = {
  title: "Perisai — masuk",
  description: "Masuk ke akun Perisai untuk memantau laporan dan pendampinganmu.",
};

export default function MasukPage() {
  return (
    <div className="flex min-h-screen flex-wrap bg-white text-[#0d0f14]">
      <AuthArtPanel
        title="Senang kamu kembali"
        note="Keluar dari akun kalau memakai komputer bersama."
      />

      <main className="flex flex-1 basis-[420px] flex-col items-center justify-center px-6 py-10">
        <div className="flex w-full max-w-[400px] flex-col gap-[18px]">
          <Link href="/" className="flex items-center gap-2.5 text-2xl font-semibold">
            <Logo />
            Perisai
          </Link>

          <div>
            <h1 className="m-0 text-[36px] font-medium leading-tight">Masuk</h1>
            <p className="leading-[1.6] text-[#555]">Lanjutkan memantau laporanmu.</p>
          </div>

          <LoginForm />
        </div>
      </main>
    </div>
  );
}
