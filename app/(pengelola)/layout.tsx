import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { CommandSearchBar } from "@/components/pengelola/CommandSearchBar";
import { PengelolaMobileNav, PengelolaSidebar } from "@/components/pengelola/PengelolaSidebar";
import { createClient } from "@/lib/supabase/server";

export default async function PengelolaLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/masuk");

  const { data: profil } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profil?.role !== "pengelola") redirect("/dashboard");

  const [menungguRes, laporanBaruRes, laporanTotalRes] = await Promise.all([
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "mahasiswa")
      .eq("status_verifikasi", "menunggu"),
    supabase.from("reports").select("*", { count: "exact", head: true }).eq("status", "baru"),
    supabase.from("reports").select("*", { count: "exact", head: true }),
  ]);

  const counts = {
    menungguCount: menungguRes.count ?? 0,
    laporanBaruCount: laporanBaruRes.count ?? 0,
  };

  return (
    <div className="flex min-h-screen bg-white font-sans text-[#0d0f14]">
      <PengelolaSidebar {...counts} />

      <div className="flex min-w-0 flex-1 flex-col">
        <PengelolaMobileNav {...counts} />
        <main className="bg-dots flex-1 px-5 pb-12 pt-6 lg:px-8 lg:pt-7">
          <div className="flex flex-col gap-5">
            <CommandSearchBar
              menungguCount={counts.menungguCount}
              laporanTotal={laporanTotalRes.count ?? 0}
            />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
