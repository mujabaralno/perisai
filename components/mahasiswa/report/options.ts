export type ReportOption = {
  value: string;
  label: string;
  description: string;
};

export const kategoriOptions: ReportOption[] = [
  {
    value: "1",
    label: "Fisik",
    description: "Kontak fisik, dengan atau tanpa alat.",
  },
  {
    value: "2",
    label: "Psikis",
    description: "Menghina, mengancam, atau mengucilkan.",
  },
  {
    value: "3",
    label: "Perundungan",
    description: "Berulang, dengan kuasa tidak seimbang.",
  },
  {
    value: "4",
    label: "Kekerasan seksual",
    description: "Melecehkan tubuh atau seksualitas.",
  },
  {
    value: "5",
    label: "Diskriminasi dan intoleransi",
    description: "Pembedaan karena identitas.",
  },
  {
    value: "6",
    label: "Kebijakan mengandung kekerasan",
    description: "Aturan yang menimbulkan kekerasan.",
  },
];

export const hubunganOptions: ReportOption[] = [
  {
    value: "mengalami",
    label: "Mengalami",
    description: "Kamu yang mengalami kejadian.",
  },
  {
    value: "menyaksikan",
    label: "Menyaksikan",
    description: "Kamu melihat kejadiannya.",
  },
  {
    value: "mengetahui",
    label: "Mengetahui",
    description: "Kamu tahu dari cerita orang lain.",
  },
];

export type ReportDraft = {
  kategori: string;
  hubungan: string;
  tanggalKejadian: string;
  waktuKejadian: string;
  lokasi: string;
  terlapor: string;
  alamat: string;
  kronologi: string;
  pihakTerlibat: string;
  saksi: string;
  kontakAlternatif: string;
  files: File[];
};

export const initialReportDraft: ReportDraft = {
  kategori: "",
  hubungan: "",
  tanggalKejadian: "",
  waktuKejadian: "",
  lokasi: "",
  terlapor: "",
  alamat: "",
  kronologi: "",
  pihakTerlibat: "",
  saksi: "",
  kontakAlternatif: "",
  files: [],
};
