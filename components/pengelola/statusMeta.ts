import type { StatusLaporan, PrioritasLaporan } from "@/types";

export type PengelolaBadgeTone = "info" | "success" | "warning" | "process" | "danger" | "neutral";

export const statusMeta: Record<StatusLaporan, { label: string; tone: PengelolaBadgeTone }> = {
  baru: { label: "Baru", tone: "info" },
  ditinjau: { label: "Diperiksa", tone: "warning" },
  diproses: { label: "Ditindaklanjuti", tone: "process" },
  selesai: { label: "Selesai", tone: "success" },
};

export const prioritasMeta: Record<PrioritasLaporan, { label: string; tone: PengelolaBadgeTone }> = {
  tinggi: { label: "Tinggi", tone: "danger" },
  sedang: { label: "Sedang", tone: "warning" },
  rendah: { label: "Rendah", tone: "neutral" },
};
