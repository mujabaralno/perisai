"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/shared/Button";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    setLoading(false);
    router.push("/masuk");
    router.refresh();
  }

  return (
    <Button type="button" variant="secondary" disabled={loading} onClick={handleLogout}>
      {loading ? "Keluar..." : "Keluar akun"}
    </Button>
  );
}
