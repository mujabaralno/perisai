import z from "zod"

export const createReportSchema = z.object({
  hubungan: z.enum(["mengalami", "menyaksikan", "mengetahui"]),
  kategoriId: z.coerce.number().int().positive("Jenis kejadian wajib dipilih"),
  tanggalKejadian: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : null)),
  waktuKejadian: z
    .string()
    .trim()
    .max(60)
    .optional()
    .transform((v) => (v ? v : null)),
  lokasi: z
    .string()
    .trim()
    .max(300)
    .optional()
    .transform((v) => (v ? v : null)),
  kronologi: z
    .string()
    .trim()
    .min(10, "Kronologi minimal 10 karakter")
    .max(5000, "Kronologi maksimal 5000 karakter"),
  pihakTerlibat: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .transform((v) => (v ? v : null)),
  saksi: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .transform((v) => (v ? v : null)),
  kontakAlternatif: z
    .string()
    .trim()
    .max(200)
    .optional()
    .transform((v) => (v ? v : null)),
  terlapor: z.string().min(1),
  alamat: z.string().optional()
});