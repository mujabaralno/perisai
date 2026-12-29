import { Card } from "@/components/shared/Card";
import { Pill } from "@/components/shared/Pill";
import { SectionHeading } from "@/components/shared/SectionHeading";

const categories = [
  "Fisik",
  "Psikis",
  "Perundungan",
  "Kekerasan seksual",
  "Diskriminasi dan intoleransi",
  "Kebijakan mengandung kekerasan",
];

const gridClass =
  "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]";

export function FeaturesSection() {
  return (
    <section
      id="fitur"
      className="mx-auto my-[72px] flex max-w-[1100px] flex-col gap-5 rounded-[32px] bg-[#f3f4f6] px-6 py-14"
    >
      <SectionHeading
        eyebrow="Fitur"
        title="Semua dalam satu tempat"
        description="Tidak perlu formulir kertas atau menunggu tanpa kabar."
      />

      <div className={`${gridClass} mt-5`}>
        <Card padding="lg">
          <div className="mb-6 flex items-center gap-3.5 rounded-[14px] bg-[#f5f6f9] p-[18px]">
            <span className="flex h-[26px] w-11 justify-end rounded-full bg-[#1565e8] p-[3px]">
              <span className="h-5 w-5 rounded-full bg-white" />
            </span>
            Sembunyikan nama saya
          </div>
          <h3 className="text-xl font-semibold">Lapor tanpa nama</h3>
          <p className="text-[#555] leading-[1.6]">
            Simpan kode tiket untuk membuka laporanmu lagi.
          </p>
        </Card>

        <Card padding="lg">
          <div className="mb-6 flex flex-col gap-2 text-sm">
            <span className="self-start rounded-[14px] bg-[#f0f1f5] px-3.5 py-2.5">
              Apakah dosen terkait akan tahu?
            </span>
            <span className="self-end rounded-[14px] bg-[#1565e8] px-3.5 py-2.5 text-white">
              Kami jelaskan dulu sebelum ada langkah apa pun.
            </span>
          </div>
          <h3 className="text-xl font-semibold">Percakapan tertutup</h3>
          <p className="text-[#555] leading-[1.6]">
            Tanya jawab dengan Satgas langsung di laporanmu.
          </p>
        </Card>

        <Card id="jenis" padding="lg">
          <div className="mb-6 flex flex-wrap gap-2 text-sm">
            {categories.map((category) => (
              <Pill key={category}>{category}</Pill>
            ))}
          </div>
          <h3 className="text-xl font-semibold">Jenis aduan jelas</h3>
          <p className="text-[#555] leading-[1.6]">
            Mengacu pada Permendikbudristek No. 55 Tahun 2024.
          </p>
        </Card>

        <Card variant="outline" padding="lg">
          <div className="mb-6 rotate-[-2deg] rounded-[14px] bg-[#ffd84d] p-6 text-2xl font-semibold">
            Saya saksi
          </div>
          <h3 className="text-xl font-semibold">Untuk korban dan saksi</h3>
          <p className="text-[#555] leading-[1.6]">
            Melihat kejadian? Ceritamu juga bisa membantu.
          </p>
        </Card>
      </div>
    </section>
  );
}
