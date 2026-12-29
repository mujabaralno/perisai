import { TocNav } from "@/components/shared/TocNav";
import { PrivacySectionCard } from "./PrivacySectionCard";

const tocItems = [
  { href: "#data", label: "Data yang kami kumpulkan" },
  { href: "#tujuan", label: "Untuk apa data dipakai" },
  { href: "#akses", label: "Siapa yang bisa melihat" },
  { href: "#anonim", label: "Lapor tanpa nama dan batasannya" },
  { href: "#simpan", label: "Penyimpanan dan keamanan" },
  { href: "#hak", label: "Hakmu" },
  { href: "#kontak", label: "Kontak dan perubahan" },
];

const listClass = "m-0 list-disc pl-5 leading-[1.7] text-[#555]";

export function PrivacyContent() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <TocNav items={tocItems} className="max-w-[300px] flex-1 basis-[240px]" />

      <div className="flex min-w-0 flex-[3] basis-[480px] flex-col gap-4">
        <PrivacySectionCard id="data" title="1. Data yang kami kumpulkan">
          <ul className={listClass}>
            <li>
              <strong>Akun (opsional):</strong> nama panggilan, email kampus, peran, dan kata sandi
              yang tersimpan dalam bentuk acak.
            </li>
            <li>
              <strong>Laporan:</strong> cerita, waktu, tempat, pihak yang disebut, dan bukti yang
              kamu unggah.
            </li>
            <li>
              <strong>Komunikasi:</strong> pesan dengan Satgas dan jadwal pendampingan.
            </li>
            <li>
              <strong>Data teknis:</strong> catatan server seperti alamat IP, jenis perangkat, dan
              waktu akses.
            </li>
          </ul>
        </PrivacySectionCard>

        <PrivacySectionCard id="tujuan" title="2. Untuk apa data dipakai">
          <p className="leading-[1.6] text-[#555]">
            Data dipakai hanya untuk menerima, memeriksa, dan menindaklanjuti laporan, memberi
            pendampingan, menjaga keamanan sistem, serta memenuhi kewajiban hukum. Data tidak dijual
            dan tidak dipakai untuk iklan.
          </p>
        </PrivacySectionCard>

        <PrivacySectionCard id="akses" title="3. Siapa yang bisa melihat">
          <p className="leading-[1.6] text-[#555]">
            Isi laporan hanya untuk anggota Satgas yang menanganinya. Data dapat dibagikan kepada
            pendamping atas persetujuanmu, atau kepada pihak berwenang jika diwajibkan hukum atau
            ada bahaya mendesak terhadap keselamatan seseorang.
          </p>
        </PrivacySectionCard>

        <PrivacySectionCard id="anonim" title="4. Lapor tanpa nama dan batasannya">
          <p className="leading-[1.6] text-[#555]">
            Kamu boleh melapor tanpa nama. Namun cerita atau bukti tertentu bisa membuatmu dikenali,
            dan catatan teknis server masih dapat terbentuk. Hindari menulis detail tentang dirimu
            yang tidak diperlukan.
          </p>
        </PrivacySectionCard>

        <PrivacySectionCard id="simpan" title="5. Penyimpanan dan keamanan">
          <p className="leading-[1.6] text-[#555]">
            Data disimpan selama [MASA SIMPAN] setelah kasus ditutup, lalu dihapus atau dianonimkan.
            Akses dibatasi sesuai peran. Tidak ada sistem yang sepenuhnya kebal, jadi jaga kode
            tiketmu seperti kata sandi.
          </p>
        </PrivacySectionCard>

        <PrivacySectionCard id="hak" title="6. Hakmu">
          <p className="leading-[1.6] text-[#555]">
            Sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, kamu antara lain berhak:
          </p>
          <ul className={listClass}>
            <li>mendapat informasi tentang penggunaan datamu</li>
            <li>mengakses dan meminta salinan</li>
            <li>memperbaiki data yang keliru</li>
            <li>meminta pemrosesan diakhiri atau data dihapus</li>
            <li>menarik persetujuan</li>
          </ul>
          <p className="leading-[1.6] text-[#555]">
            Sebagian permintaan bisa dibatasi oleh ketentuan hukum, misalnya saat proses penegakan
            hukum berjalan.
          </p>
        </PrivacySectionCard>

        <PrivacySectionCard id="kontak" title="7. Kontak dan perubahan">
          <p className="leading-[1.6] text-[#555]">
            Kirim pertanyaan atau permintaan ke [EMAIL SATGAS] atau [NOMOR SATGAS]. Perubahan
            penting pada kebijakan ini akan diumumkan di situs sebelum berlaku.
          </p>
        </PrivacySectionCard>
      </div>
    </div>
  );
}
