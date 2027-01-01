"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  createUserSchema,
  loginUserSchema,
} from "@/lib/validation/auth-validation";
import { AuthState, SignInState } from "@/types";
import { redirect } from "next/navigation";

export async function signUpAction(
  _prevState: AuthState | undefined,
  formData: FormData,
): Promise<AuthState> {
  const values = {
    full_name: String(formData.get("full_name") ?? ""),
    nim: String(formData.get("nim") ?? ""),
    email: String(formData.get("email") ?? ""),
  };
  const rawPassword = formData.get("password");

  if (rawPassword !== formData.get("confirm")) {
    return { error: "Kata sandi tidak sama.", field: "confirm", values };
  }

  if (!formData.get("agree"))
    return { error: "Kamu harus menyetujui kebijakan privasi", field: "agree" };

  const parsed = createUserSchema.safeParse({
    ...values,
    password: rawPassword,
  });

  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue?.path[0];
    return {
      error: issue?.message ?? "Data tidak valid",
      field:
        field === "full_name" ||
        field === "nim" ||
        field === "email" ||
        field === "password"
          ? field
          : undefined,
      values,
    };
  }

  const { full_name, email, nim, password } = parsed.data;
  const admin = createAdminClient();

  const { data: existing, error: checkError } = await admin
    .from("profiles")
    .select("nim, email")
    .or(`nim.eq."${nim}",email.eq."${email.toLowerCase()}"`);

  if (checkError) {
    return { error: "Gagal memeriksa data. Coba lagi.", values };
  }

  if (existing.length > 0) {
    const nimTaken = existing.some((user) => user.nim === nim);

    return {
      error: nimTaken ? "NIM sudah terdaftar." : "Email sudah terdaftar.",
      field: nimTaken ? "nim" : "email",
      hint: "Masuk dengan akun yang sudah ada atau hubungi petugas.",
      values,
    };
  }

  const { error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name, nim },
  });

  if (error) {
    return {
      error: "Pendaftaran gagal. Coba lagi atau hubungi admin.",
      values,
    };
  }

  const supabase = await createClient(); // yang ini nyimpen session di cookie
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) redirect("/masuk");
  redirect("/dashboard");
}

export async function signInAction(
  _prevState: SignInState | undefined,
  formData: FormData,
): Promise<SignInState> {
  const parsed = loginUserSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return {
      error: issue?.message ?? "Data tidak valid",
    };
  }

  const { email, password } = parsed.data;

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (error) {
    return { error: "Email atau kata sandi salah." };
  }

  const { data: profil } = await supabase
    .from("profiles")
    .select("role, status_verifikasi")
    .eq("id", data.user.id)
    .single();

  if (profil?.role === "pengelola") {
    redirect("/pengelola");
  }

  if (profil?.role === "satgas") {
    redirect("/satgas");
  }

  redirect("/dashboard");
}
