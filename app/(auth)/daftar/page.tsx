import type { Metadata } from "next";
import Link from "next/link";
import { AuthArtPanel } from "@/components/auth/AuthArtPanel";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { Logo } from "@/components/shared/Logo";

export const metadata: Metadata = {
  title: "Perisai — daftar",
  description: "Buat akun Perisai agar laporan dan pendampinganmu mudah dipantau.",
};

export default function DaftarPage() {
  return (
    <div className="flex min-h-screen flex-wrap bg-white text-[#0d0f14]">
      <AuthArtPanel
        title="Ruang aman untuk bercerita"
        note="Kamu tidak harus punya akun untuk melapor."
      />

      <main className="flex flex-1 basis-105 flex-col items-center justify-center px-6 py-10">
        <div className="flex w-full max-w-100 flex-col gap-4.5">
          <Link href="/" className="flex items-center gap-2.5 text-2xl font-semibold">
            <Logo />
            Perisai
          </Link>

          <div>
            <h1 className="m-0 text-[36px] font-medium leading-tight">Daftar</h1>
            <p className="leading-[1.6] text-[#555]">
              Buat akun agar laporanmu mudah dipantau.
            </p>
          </div>

          <RegisterForm />
        </div>
      </main>
    </div>
  );
}
