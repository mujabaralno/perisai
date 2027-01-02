"use server"
import { createClient } from "@/lib/supabase/server";
import { ActionResult } from "@/types";
import { revalidatePath } from "next/cache";

export async function adminRequired() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, admin: false };

  const { data } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  return { supabase, user, admin: data?.role === "pengelola" };
}

export async function actionVerifAccount(
  userId: string,
  setuju: boolean,
): Promise<ActionResult> {
  const { supabase, admin, user } = await adminRequired();

  if (!admin || !user) return { ok: false, error: "Akses ditolak" };

  const { data, error } = await supabase
    .from("profiles")
    .update({
      status_verifikasi: setuju ? "terverifikasi" : "ditolak",
      verified_by: user.id,
      verified_at: new Date().toISOString(),
    })
    .eq("id", userId)
    .eq("role", "mahasiswa")
    .eq("status_verifikasi", "menunggu").select("id, status_verifikasi")
    .maybeSingle();

  if (error) return { ok: false, error: "Verifikasi gagal. Coba lagi." };
  if (!data)
    return {
      ok: false,
      error: "Akun sudah diproses atau tidak tersedia. Muat ulang daftar.",
    };

  await supabase.rpc("fn_catat_audit", {
    p_aksi: "profiles.update",
    p_entitas: "profiles",
    p_entitas_id: userId,
  });

  revalidatePath("/pengelola/verifikasi");

  return { ok: true, data: undefined };
}
