import { MAKS_UKURAN_BERKAS, MIME_DIIZINKAN } from "@/constants";

const MAKS_TOTAL_BERKAS = 2 * MAKS_UKURAN_BERKAS;
const jenisBerkas = new Set<string>(MIME_DIIZINKAN);

export function galatBerkasLaporan(files: File[]) {
  let total = 0;
  for (const file of files) {
    if (!jenisBerkas.has(file.type)) return `Jenis berkas ${file.name} tidak didukung.`;
    if (!file.size) return `Berkas ${file.name} kosong.`;
    if (file.size > MAKS_UKURAN_BERKAS) return `Berkas ${file.name} melebihi 25 MB.`;
    total += file.size;
  }
  return total > MAKS_TOTAL_BERKAS ? "Total ukuran berkas tidak boleh melebihi 50 MB." : null;
}