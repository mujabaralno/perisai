import { Pill } from "@/components/shared/Pill";

export function PrivacyHero() {
  return (
    <header className="bg-dots mx-4 flex flex-col items-center gap-5 rounded-[32px] border border-[#e8e8ec] px-6 py-16 text-center">
      <Pill>Kebijakan privasi</Pill>

      <h1 className="m-0 text-[clamp(36px,5vw,64px)] font-medium leading-[1.1]">
        Ceritamu milikmu,
        <br />
        <span className="text-[#878a91]">kami wajib menjaganya</span>
      </h1>

      <p className="leading-[1.6] text-[#555]">Berlaku sejak [TANGGAL BERLAKU]</p>
    </header>
  );
}
