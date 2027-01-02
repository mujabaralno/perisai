import { shortKategori } from "@/constants";

export function namaPendek(nama: string) {
  return shortKategori[nama] ?? nama;
}

export function ambilSatu<T>(embed: T | T[] | null): T | null {
  if (Array.isArray(embed)) return embed[0] ?? null;
  return embed;
}

export function teksMenunggu(createdAt: string) {
  const umurHari = Math.max(
    0,
    Math.floor((Date.now() - new Date(createdAt).getTime()) / 86_400_000),
  );
  if (umurHari === 0) return "hari ini";
  return `menunggu ${umurHari} hari`;
}

export const formatTanggal = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});