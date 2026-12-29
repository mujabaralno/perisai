"use client";

import { useActionState } from "react";
import { Button } from "@/components/shared/Button";
import { CheckboxField } from "@/components/shared/CheckboxField";
import { TextField } from "@/components/shared/TextField";
import { TextLink } from "@/components/shared/TextLink";
import { signUpAction } from "@/actions/auth.action";
import Link from "next/link";

export function RegisterForm() {
  const [state, action, pending] = useActionState(signUpAction, undefined);

  return (
    <form action={action} className="flex flex-col gap-4.5">
      <TextField
        id="full_name"
        name="full_name"
        label="Nama Lengkap"
        type="text"
        placeholder="Boleh nama samaran"
        autoComplete="name"
        defaultValue={state?.values?.full_name}
        required
      />

      <TextField
        id="nim"
        name="nim"
        label="NIM"
        placeholder="24073122003"
        type="text"
        inputMode="numeric"
        defaultValue={state?.values?.nim}
        required
      />

      <TextField
        id="email"
        name="email"
        label="Email kampus"
        type="email"
        placeholder="nama@kampus.ac.id"
        autoComplete="email"
        defaultValue={state?.values?.email}
        required
      />

      <TextField
        id="password"
        name="password"
        label="Kata sandi"
        type="password"
        placeholder="Minimal 8 karakter"
        autoComplete="new-password"
        minLength={8}
        required
      />

      <TextField
        id="confirm"
        name="confirm"
        label="Ulangi kata sandi"
        type="password"
        placeholder="Ketik ulang kata sandi"
        autoComplete="new-password"
        required
      />

      <CheckboxField id="agree" name="agree" required>
        <Link href="/privasi" className="underline">
          Saya setuju dengan kebijakan privasi
        </Link>
      </CheckboxField>

      <Button type="submit" size="xl" disabled={pending}>
        {pending ? "Memproses..." : "Buat akun"}
      </Button>

      {state?.error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      <p className="text-center leading-[1.6] text-[#555]">
        Sudah punya akun? <TextLink href="/masuk">Masuk</TextLink>
      </p>
    </form>
  );
}
