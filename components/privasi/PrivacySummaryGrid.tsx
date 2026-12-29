import { PrivacySummaryCard } from "./PrivacySummaryCard";

const summaryItems = [
  {
    title: "Tidak dijual",
    description: "Datamu tidak diperjualbelikan atau dipakai untuk iklan.",
  },
  {
    title: "Akses terbatas",
    description: "Isi laporan hanya untuk yang menangani.",
  },
  {
    title: "Kamu punya kendali",
    description: "Kamu bisa meminta akses, perbaikan, atau penghapusan.",
  },
];

const gridClass = "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]";

export function PrivacySummaryGrid() {
  return (
    <div className={gridClass}>
      {summaryItems.map((item) => (
        <PrivacySummaryCard key={item.title} title={item.title}>
          {item.description}
        </PrivacySummaryCard>
      ))}
    </div>
  );
}
