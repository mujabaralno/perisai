const shortKategori: Record<string, string> = {
  "Kekerasan Fisik": "Fisik",
  "Kekerasan Psikis": "Psikis",
  "Kekerasan Seksual": "Seksual",
  "Diskriminasi dan Intoleransi": "Diskriminasi",
  "Kebijakan yang Mengandung Kekerasan": "Kebijakan",
};

export function namaKategoriPendek(nama: string) {
  return shortKategori[nama] ?? nama;
}
