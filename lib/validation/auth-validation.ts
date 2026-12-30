import z from "zod";

export const createUserSchema = z.object({
  email: z.email(),
  nim: z.string().min(11).regex(/^\d+$/, "NIM harus berupa angka"),
  full_name: z.string().min(4),
  password: z.string().min(8),
});

export const loginUserSchema = z.object({
  email: z.email(),
  password: z.string().min(8)
})
