"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/shared/Button";
import { CheckboxField } from "@/components/shared/CheckboxField";
import { TextField } from "@/components/shared/TextField";
import { TextLink } from "@/components/shared/TextLink";
import { createClient } from "@/lib/supabase/client";


export function RegisterForm() {
  const router = useRouter();
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (password.length < 8) {
      setError("Kata sandi minimal 8 karakter.");
      return;
    }
    if (password !== confirm) {
      setError("Kata sandi dan ulangi kata sandi tidak cocok.");
      return;
    }
    if (!agreed) {
      setError("Kamu harus menyetujui kebijakan privasi.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: nama },
      },
    });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    if (data.session) {
      router.push("/");
      router.refresh();
      return;
    }

    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
      <TextField
        id="nama"
        label="Nama Lengkap"
        type="text"
        placeholder="Boleh nama samaran"
        autoComplete="nama lengkap"
        value={nama}
        onChange={setNama}
        required
      />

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
        placeholder="Minimal 8 karakter"
        autoComplete="new-password"
        value={password}
        onChange={setPassword}
        required
        minLength={8}
      />

      <TextField
        id="confirm"
        label="Ulangi kata sandi"
        type="password"
        placeholder="Ketik ulang kata sandi"
        autoComplete="new-password"
        value={confirm}
        onChange={setConfirm}
        required
      />

      <CheckboxField id="agree" checked={agreed} onChange={setAgreed}>
        Saya setuju dengan kebijakan privasi
      </CheckboxField>

      <Button type="submit" size="xl" disabled={loading}>
        {loading ? "Memproses..." : "Buat akun"}
      </Button>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {success && (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Akun berhasil dibuat. Cek email kamu untuk verifikasi, lalu masuk.
        </p>
      )}

      <p className="text-center leading-[1.6] text-[#555]">
        Sudah punya akun? <TextLink href="/masuk">Masuk</TextLink>
      </p>
    </form>
  );
}
