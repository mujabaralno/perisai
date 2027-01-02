export const MIME_DIIZINKAN = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "video/mp4",
] as const;

export const MAKS_UKURAN_BERKAS = 25 * 1024 * 1024; 

export const shortKategori: Record<string, string> = {
  "Kekerasan Fisik": "Fisik",
  "Kekerasan Psikis": "Psikis",
  "Kekerasan Seksual": "Seksual",
  "Diskriminasi dan Intoleransi": "Diskriminasi",
  "Kebijakan yang Mengandung Kekerasan": "Kebijakan",
};