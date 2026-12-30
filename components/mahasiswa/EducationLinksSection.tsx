import Link from "next/link";
import { Card } from "@/components/shared/Card";

const educationLinks = [
  {
    title: "Kenali jenis kekerasan",
    description: "Enam bentuk dan contohnya.",
    href: "/jenis",
  },
  {
    title: "Setelah melapor, lalu apa?",
    description: "Alur pemeriksaan dan pendampingan.",
    href: "/layanan#alur",
  },
  {
    title: "Hak dan privasimu",
    description: "Siapa yang bisa melihat datamu.",
    href: "/privasi",
  },
];

const gridClass = "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]";

export function EducationLinksSection() {
  return (
    <section id="edukasi" className="flex flex-col gap-5">
      <h2 className="m-0 text-left text-[32px] font-medium">Bisa kamu baca sekarang</h2>

      <div className={gridClass}>
        {educationLinks.map((item) => (
          <Link key={item.title} href={item.href} className="block">
            <Card className="h-full p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-1.5 leading-[1.6] text-[#555]">{item.description}</p>
              <p className="mt-3 font-semibold text-[#4a2aae]">Baca →</p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
