export type SignUp = {
  full_name: string;
  nim: string;
  email: string;
  password: string;
};

export type SignIn = {
  email: string;
  password: string;
};

export type AuthState = {
  error: string;
  success?: string;
  field?: keyof SignUp | "confirm" | "agree";
  hint?: string;
  values?: Pick<SignUp, "full_name" | "nim" | "email">;
};

export type SignInState = {
  error?: string;
  success?: string;
  field?: keyof SignIn | "";
  hint?: string;
  values?: { email: string };
};
