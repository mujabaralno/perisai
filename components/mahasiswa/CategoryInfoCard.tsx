import { Card } from "@/components/shared/Card";
import { Pill } from "@/components/shared/Pill";

const categories = [
  "Fisik",
  "Psikis",
  "Perundungan",
  "Kekerasan seksual",
  "Diskriminasi dan intoleransi",
  "Kebijakan mengandung kekerasan",
];

export function CategoryInfoCard() {
  return (
    <Card id="edukasi" padding="none" className="flex flex-col gap-3.5 p-7">
      <h3 className="text-xl font-semibold">Kategori kekerasan</h3>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Pill key={category}>{category}</Pill>
        ))}
      </div>

      <a
        href="/jenis"
        className="inline-flex min-h-11 items-center font-semibold text-[#4a2aae] hover:opacity-80"
      >
        Pelajari tiap kategori →
      </a>
    </Card>
  );
}
