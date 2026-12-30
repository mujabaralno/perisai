import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MenungguDashboard } from "@/components/mahasiswa/MenungguDashboard";
import { TerverifikasiDashboard } from "@/components/mahasiswa/TerverifikasiDashboard";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Perisai — dashboard",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/masuk");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, nim, role, status_verifikasi")
    .eq("id", user.id)
    .single();

  if (!profile) redirect("/masuk");

  if (profile.status_verifikasi === "menunggu") {
    return <MenungguDashboard profile={profile} />;
  }

  if (profile.status_verifikasi === "terverifikasi") {
    return <TerverifikasiDashboard profile={profile} />;
  }

  if (profile.status_verifikasi === "ditolak") {
    return (
      <div className="mx-auto max-w-190 px-6 py-16 text-center">
        <h1 className="text-[32px] font-medium">Akunmu belum bisa dipakai</h1>
        <p className="mt-2 leading-[1.6] text-[#555]">
          Verifikasi akunmu ditolak. Hubungi Satgas untuk informasi lebih lanjut.
        </p>
      </div>
    );
  }

  return null;
}
