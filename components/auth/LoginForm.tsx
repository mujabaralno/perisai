"use client";

import { useActionState } from "react";
import { Button } from "@/components/shared/Button";
import { TextField } from "@/components/shared/TextField";
import { TextLink } from "@/components/shared/TextLink";
import { signInAction } from "@/actions/auth.action";

export function LoginForm() {
  const [state, action, pending] = useActionState(signInAction, undefined);


  return (
    <form action={action} className="flex flex-col gap-4.5">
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
        placeholder="Kata sandi"
        autoComplete="current-password"
        required
      />

      <TextLink href="/lupa-sandi" className="-mt-2 self-end">
        Lupa kata sandi?
      </TextLink>

      <Button type="submit" size="xl" disabled={pending}>
        {pending ? "Memproses..." : "Masuk"}
      </Button>

      {state?.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <p className="text-center leading-[1.6] text-[#555]">atau</p>

      <p className="text-center leading-[1.6] text-[#555]">
        Belum punya akun? <TextLink href="/daftar">Daftar</TextLink>
      </p>
    </form>
  );
}
