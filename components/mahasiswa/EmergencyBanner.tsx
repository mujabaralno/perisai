import { Button } from "@/components/shared/Button";

type EmergencyBannerProps = {
  title?: string;
};

export function EmergencyBanner({
  title = "Sedang tidak aman? Jangan tunggu verifikasi.",
}: EmergencyBannerProps) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-5 rounded-[20px] border-2 border-[#efc4c1] bg-[#fff6f5] p-7">
      <div className="flex-1 basis-[420px]">
        <h3 className="text-xl font-semibold text-[#b3261e]">{title}</h3>
        <p className="mt-1.5 leading-[1.6] text-[#555]">
          Hubungi Satgas di [NOMOR SATGAS], SAPA 129, atau 112.
        </p>
      </div>
      <Button href="tel:129" variant="secondary" className="text-[#b3261e]!">
        Hubungi SAPA 129
      </Button>
    </section>
  );
}
