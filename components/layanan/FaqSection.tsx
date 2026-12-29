import { FaqItem } from "@/components/shared/FaqItem";
import { SectionHeading } from "@/components/shared/SectionHeading";

const faqItems = [
  {
    question: "Apakah harus menyebut nama?",
    answer: "Tidak. Kamu bisa melapor tanpa nama dan membuka laporan lewat kode tiket.",
  },
  {
    question: "Bagaimana kalau belum punya bukti?",
    answer: "Tetap boleh bercerita. Satgas akan menjelaskan apa saja yang bisa membantu.",
  },
  {
    question: "Apakah bisa konseling tanpa melapor?",
    answer: "Bisa. Ajukan pendampingan, lalu putuskan soal laporan kapan pun kamu siap.",
  },
];

export function FaqSection() {
  return (
    <section className="mx-auto flex max-w-[800px] flex-col gap-6 px-6 pb-[88px] pt-[88px]">
      <SectionHeading eyebrow="Tanya jawab" title="Masih ragu?" />

      {faqItems.map((item) => (
        <FaqItem key={item.question} question={item.question}>
          {item.answer}
        </FaqItem>
      ))}
    </section>
  );
}
