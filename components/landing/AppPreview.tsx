import { Card } from "@/components/shared/Card";

const steps = [
  { label: "Diterima", done: true },
  { label: "Diperiksa", done: true, current: true },
  { label: "Pendampingan", done: false },
  { label: "Selesai", done: false },
];

export function AppPreview() {
  return (
    <div className="rounded-t-[24px] bg-[linear-gradient(#22c3f7,rgba(34,195,247,0))] px-8 pt-10">
      <div className="flex min-h-[400px] overflow-hidden rounded-t-[18px] bg-white">
        <aside className="hidden w-[200px] flex-col gap-5 border-r border-[#eee] p-6 text-sm min-[1000px]:flex">
          <strong className="text-lg">Perisai</strong>
          <span className="rounded-lg bg-[#eef0f4] px-3 py-2">Beranda</span>
          <span>Laporan saya</span>
          <span>Pesan</span>
          <span>Jadwal</span>
          <span>Panduan</span>
        </aside>

        <div className="flex flex-1 flex-col gap-4 bg-[#f7f8fa] p-6">
          <div className="text-[28px] text-[#6b6f78]">
            Selamat pagi, <span className="text-[#0d0f14]">Pelapor</span>
          </div>

          <Card>
            <h3 className="text-xl font-semibold">Perjalanan laporan PRS-0142</h3>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {steps.map((step) => (
                <span
                  key={step.label}
                  className={`flex-1 border-t-[5px] pt-2 ${
                    step.done ? "border-[#1565e8]" : "border-[#dde0e7]"
                  } ${step.current ? "font-semibold" : ""}`}
                >
                  {step.label}
                </span>
              ))}
            </div>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <h3 className="text-xl font-semibold">Pesan dari Satgas</h3>
              <p className="mt-2 text-sm text-[#555]">
                “Kami sudah membaca ceritamu. Kapan kamu nyaman untuk bicara?”
              </p>
            </Card>
            <Card>
              <h3 className="text-xl font-semibold">Sesi berikutnya</h3>
              <p className="text-[32px] text-[#0d0f14]">13.00</p>
              <p className="text-sm text-[#555]">Senin, ruang konseling</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
