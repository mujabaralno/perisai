import { Button } from "@/components/shared/Button";

type ResponseBannerProps = {
  count: number;
  href: string;
};

export function ResponseBanner({ count, href }: ResponseBannerProps) {
  return (
    <section className="px-8 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-[#fdf08a] px-7 py-6">
      <div className="">
        <h3 className="text-xl font-semibold">{count} respons baru dari Satgas</h3>
        <p className="leading-[1.6] text-[#4a4420]">Isinya baru tampil setelah kamu buka.</p>
      </div>
      <Button href={href} variant="secondary">
        Buka respons
      </Button>
    </section>
  );
}
