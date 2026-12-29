"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/shared/Button";
import { TextField } from "@/components/shared/TextField";
import { TextLink } from "@/components/shared/TextLink";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
      <TextField
        id="email"
        label="Email kampus"
        type="email"
        placeholder="nama@kampus.ac.id"
        autoComplete="email"
        value={email}
        onChange={setEmail}
        required
      />

      <TextField
        id="password"
        label="Kata sandi"
        type="password"
        placeholder="Kata sandi"
        autoComplete="current-password"
        value={password}
        onChange={setPassword}
        required
      />

      <TextLink href="#" className="-mt-2 self-end">
        Lupa kata sandi?
      </TextLink>

      <Button type="submit" size="xl" disabled={loading}>
        {loading ? "Memproses..." : "Masuk"}
      </Button>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <p className="text-center leading-[1.6] text-[#555]">atau</p>

      <p className="text-center leading-[1.6] text-[#555]">
        Belum punya akun? <TextLink href="/daftar">Daftar</TextLink>
      </p>
    </form>
  );
}
