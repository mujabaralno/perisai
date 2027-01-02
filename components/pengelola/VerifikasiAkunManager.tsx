"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { actionVerifAccount } from "@/actions/admin.actions";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";

export type AkunVerifikasi = {
  id: string;
  full_name: string;
  nim: string | null;
  email: string;
  tanggalDaftarSingkat: string;
  tanggalDaftarLengkap: string;
  status: "menunggu" | "terverifikasi" | "ditolak";
};

type VerifikasiAkunManagerProps = {
  daftar: AkunVerifikasi[];
  adminName: string;
  tanggalHariIni: string;
};

const statusBadge: Record<
  AkunVerifikasi["status"],
  { label: string; tone: "warning" | "success" | "danger" }
> = {
  menunggu: { label: "Menunggu", tone: "warning" },
  terverifikasi: { label: "Terverifikasi", tone: "success" },
  ditolak: { label: "Ditolak", tone: "danger" },
};

const checklistLabels = [
  "NIM terdaftar di data kampus",
  "Nama sesuai dengan NIM",
  "Email memakai domain kampus",
];

const thClass =
  "border-b border-[#eee] px-2.5 py-3.5 text-left text-[13px] font-medium text-[#666]";
const tdClass = "border-b border-[#eee] px-2.5 py-3.5 text-left";

function DetailChecklist() {
  const [checks, setChecks] = useState([false, false, false]);

  return (
    <div>
      {checklistLabels.map((label, index) => (
        <label
          key={label}
          className="flex min-h-11 cursor-pointer flex-row items-center gap-3 text-[15px] font-normal"
        >
          <input
            type="checkbox"
            checked={checks[index]}
            onChange={(event) =>
              setChecks((prev) => {
                const next = [...prev];
                next[index] = event.target.checked;
                return next;
              })
            }
            className="h-5 w-5 shrink-0 accent-[#1565e8]"
          />
          {label}
        </label>
      ))}
    </div>
  );
}

export function VerifikasiAkunManager({
  daftar,
  adminName,
  tanggalHariIni,
}: VerifikasiAkunManagerProps) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(
    daftar[0]?.id ?? null,
  );
  const [confirm, setConfirm] = useState<"setuju" | "tolak" | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const terpilih =
    daftar.find((akun) => akun.id === selectedId) ?? daftar[0] ?? null;

  function pilih(id: string) {
    setSelectedId(id);
    setConfirm(null);
    setError(null);
  }

  async function proses(setuju: boolean) {
    if (!terpilih) return;
    setError(null);
    setPending(true);

    try {
      const hasil = await actionVerifAccount(terpilih.id, setuju);

      if (!hasil.ok) {
        setError(hasil.error);
        return;
      }

      setConfirm(null);
      router.refresh();
    } catch {
      setError("Terjadi kesalahan saat menghubungi server. Coba lagi.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <div className="grid relative items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="flex min-w-0 flex-col gap-3.5 rounded-[18px] bg-white p-6 shadow-[0_12px_30px_rgba(20,40,80,0.09)]">
          <h2 className="m-0 text-[19px] font-semibold">
            Antrean, terlama di atas
          </h2>

          {daftar.length === 0 ? (
            <p className="text-[#555]">Tidak ada akun pada daftar ini.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] border-collapse text-[15px]">
                <thead>
                  <tr>
                    <th className={thClass}>Nama</th>
                    <th className={thClass}>NIM</th>
                    <th className={thClass}>Daftar</th>
                    <th className={thClass}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((akun) => {
                    const aktif = akun.id === terpilih?.id;
                    return (
                      <tr
                        key={akun.id}
                        className={aktif ? "bg-[#f3f0ff]" : "bg-white"}
                      >
                        <td className={tdClass}>
                          <strong>{akun.full_name}</strong>
                        </td>
                        <td className={tdClass}>{akun.nim ?? "—"}</td>
                        <td className={tdClass}>{akun.tanggalDaftarSingkat}</td>
                        <td className={tdClass}>
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() => pilih(akun.id)}
                          >
                            {aktif ? "Dipilih" : "Periksa"}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="flex min-w-0 flex-col sticky top-6 gap-3.5 rounded-[18px] bg-white p-6 shadow-[0_12px_30px_rgba(20,40,80,0.09)]">
          {terpilih ? (
            <>
              <div className="flex items-center justify-between gap-3">
                <h2 className="m-0 text-[19px] font-semibold">
                  Data pendaftar
                </h2>
                <StatusBadge
                  tone={statusBadge[terpilih.status].tone}
                  className="whitespace-nowrap px-3 py-[5px] text-[13px]"
                >
                  {statusBadge[terpilih.status].label}
                </StatusBadge>
              </div>

              <div className="flex justify-between gap-3 border-b border-[#eee] pb-2.5">
                <span className="text-[#666]">Nama</span>
                <strong className="text-right">{terpilih.full_name}</strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#eee] pb-2.5">
                <span className="text-[#666]">NIM</span>
                <strong className="text-right">{terpilih.nim ?? "—"}</strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#eee] pb-2.5">
                <span className="text-[#666]">Email kampus</span>
                <strong className="break-all text-right">
                  {terpilih.email}
                </strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#eee] pb-2.5">
                <span className="text-[#666]">Mendaftar</span>
                <strong className="text-right">
                  {terpilih.tanggalDaftarLengkap}
                </strong>
              </div>

              {terpilih.status === "menunggu" ? (
                <>
                  <DetailChecklist key={terpilih.id} />

                  <div className="flex gap-2.5">
                    <Button
                      type="button"
                      variant="secondary"
                      className="flex-1 border-[#efc4c1]! !text-[#b3261e]"
                      onClick={() => setConfirm("tolak")}
                      disabled={pending}
                    >
                      Tolak
                    </Button>
                    <Button
                      type="button"
                      className="flex-1"
                      onClick={() => setConfirm("setuju")}
                      disabled={pending}
                    >
                      Setujui
                    </Button>
                  </div>
                </>
              ) : (
                <p className="text-[#555]">Akun ini sudah diproses.</p>
              )}
            </>
          ) : (
            <p className="text-[#555]">
              Pilih akun dari antrean untuk melihat data pendaftar.
            </p>
          )}
        </section>
      </div>

      {terpilih && confirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0f14]/40 p-5"
          onClick={() => {
            if (!pending) {
              setConfirm(null);
              setError(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={confirm === "setuju" ? "Setujui akun ini?" : "Tolak akun ini?"}
            className="w-full max-w-[440px]"
            onClick={(event) => event.stopPropagation()}
          >
            <Card padding="none" className="flex min-w-0 flex-col gap-3.5 p-6">
              {confirm === "setuju" ? (
                <>
                  <h3 className="m-0 text-xl font-semibold">Setujui akun ini?</h3>
                  <p className="leading-[1.6] text-[#555]">
                    {terpilih.full_name} akan bisa mengajukan laporan dan mengunggah bukti.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="m-0 text-xl font-semibold">Tolak akun ini?</h3>
                  <p className="leading-[1.6] text-[#555]">
                    {terpilih.full_name} tidak akan bisa mengajukan laporan.
                  </p>
                </>
              )}

              <p className="rounded-[10px] bg-[#f5f6f9] p-3 text-[13px] leading-[1.6] text-[#555]">
                Akan dicatat: oleh {adminName}, {tanggalHariIni}
              </p>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-[#fde8e7] px-4 py-3 text-sm leading-[1.6] text-[#b3261e]"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap justify-end gap-2.5">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setConfirm(null);
                    setError(null);
                  }}
                  disabled={pending}
                >
                  Batal
                </Button>

                {confirm === "setuju" ? (
                  <Button type="button" onClick={() => proses(true)} disabled={pending}>
                    {pending ? "Menyimpan..." : "Ya, setujui"}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="secondary"
                    className="!border-[#efc4c1] !text-[#b3261e]"
                    onClick={() => proses(false)}
                    disabled={pending}
                  >
                    {pending ? "Menyimpan..." : "Ya, tolak"}
                  </Button>
                )}
              </div>
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
