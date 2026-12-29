import { createClient } from "@supabase/supabase-js";

// Klien dengan secret key: HANYA untuk operasi administratif di server
// (mis. membuat akun mahasiswa saat pendaftaran). Tidak pernah ke browser.
export function createAdminClient() {
  const url =
    process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url) throw new Error("SUPABASE_URL belum diset");
  if (!secret) throw new Error("SUPABASE_SERVICE_ROLE_KEY belum diset");

  return createClient(url, secret, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}