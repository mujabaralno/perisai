import { Fragment, type CSSProperties } from "react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { StatusBadge } from "@/components/shared/StatusBadge";

type SelesaiStep = {
  label: string;
  date?: string;
};

type DetailSelesaiCardProps = {
  kode: string;
  steps: SelesaiStep[];
};

const sparkles = [
  { left: "18%", top: 56, size: 28 },
  { left: "26%", top: 170, size: 16 },
  { left: "76%", top: 80, size: 18 },
  { left: "83%", top: 190, size: 26 },
];

const styles = {
  header: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    padding: "12px 28px",
  },
  body: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: 18,
    padding: "36px 20px 32px",
    borderTop: "1px solid #e8e8ec",
    background:
      "radial-gradient(#dcdde2 1px, transparent 1.5px) 0 0 / 10px 10px, #fbfbfc",
  },
  ribbon: {
    marginTop: 8,
    padding: "8px 22px",
    borderRadius: 12,
    background: "#f2bd45",
    borderBottom: "5px solid #a8700d",
    color: "#3d2800",
    fontWeight: 600,
  },
  title: { margin: 0, fontSize: 32, fontWeight: 500, lineHeight: 1.15 },
  text: { margin: 0, maxWidth: 480, lineHeight: 1.6, color: "#555" },
  trail: {
    display: "flex",
    alignItems: "flex-start",
    width: "100%",
    maxWidth: 640,
    marginTop: 8,
    overflowX: "auto",
  },
  line: {
    flex: 1,
    height: 8,
    borderRadius: 9,
    background: "#f2bd45",
    margin: "22px -14px 0",
  },
  step: {
    width: 112,
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
  },
  node: {
    width: 52,
    height: 52,
    boxSizing: "border-box",
    borderRadius: "50%",
    background: "linear-gradient(#ffd76a, #e8ab2c)",
    borderStyle: "solid",
    borderColor: "#a8700d",
    borderWidth: "2px 2px 6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    fontWeight: 700,
    color: "#5a3b00",
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
    marginTop: 8,
  },
} satisfies Record<string, CSSProperties>;

export function DetailSelesaiCard({ kode, steps }: DetailSelesaiCardProps) {
  return (
    <Card padding="none" className="flex flex-col overflow-hidden">
      <div style={styles.header}>
        <h1 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{kode}</h1>
        <StatusBadge tone="success">Selesai</StatusBadge>
      </div>

      <div style={styles.body}>
        {sparkles.map((sparkle) => (
          <svg
            key={sparkle.left}
            aria-hidden="true"
            width={sparkle.size}
            height={sparkle.size}
            viewBox="0 0 24 24"
            style={{ position: "absolute", left: sparkle.left, top: sparkle.top }}
          >
            <path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#f2bd45" />
          </svg>
        ))}

        <span style={styles.ribbon}>Garis akhir tercapai</span>
        <h2 style={styles.title}>Kamu sudah sampai di sini</h2>
        <p style={styles.text}>
          Laporanmu selesai ditangani. Berani bercerita itu tidak mudah, terima
          kasih sudah melakukannya.
        </p>

        <div style={styles.trail}>
          {steps.map((step, index) => (
            <Fragment key={step.label}>
              {index > 0 ? <span aria-hidden="true" style={styles.line} /> : null}
              <div style={styles.step}>
                <span aria-hidden="true" style={styles.node}>
                  ✓
                </span>
                <strong style={{ fontSize: 14 }}>{step.label}</strong>
                <span style={{ fontSize: 13, color: "#555" }}>
                  {step.date ?? "—"}
                </span>
              </div>
            </Fragment>
          ))}
        </div>

        <div style={styles.actions}>
          <Button href="#respons">Lihat respons Satgas</Button>
          <Button href="/laporan" variant="secondary">
            Ke Laporan saya
          </Button>
        </div>

        <p style={{ ...styles.text, maxWidth: "none", fontSize: 14 }}>
          Masih merasa tidak aman? Hubungi Satgas di [NOMOR SATGAS] atau SAPA 129.
        </p>
      </div>
    </Card>
  );
}