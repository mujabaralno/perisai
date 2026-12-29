import { ChatMock } from "./ChatMock";
import { FeatureShowcaseRow } from "./FeatureShowcaseRow";
import { ReportFormMock } from "./ReportFormMock";
import { StatusTimelineMock } from "./StatusTimelineMock";

export function FeatureShowcaseSection() {
  return (
    <section id="fitur" className="mx-auto flex max-w-[1100px] flex-col gap-6 px-6 pt-[88px]">
      <FeatureShowcaseRow
        title="Lapor tanpa nama"
        description="Nama boleh dikosongkan. Kode tiket jadi kunci untuk membuka laporanmu."
      >
        <ReportFormMock />
      </FeatureShowcaseRow>

      <FeatureShowcaseRow
        reverse
        title="Pantau statusnya"
        description="Lihat sampai di tahap mana laporanmu, kapan saja."
      >
        <StatusTimelineMock />
      </FeatureShowcaseRow>

      <FeatureShowcaseRow
        title="Percakapan tertutup"
        description="Bertanya dan menjawab Satgas tanpa harus membagikan nomor pribadimu."
      >
        <ChatMock />
      </FeatureShowcaseRow>
    </section>
  );
}
