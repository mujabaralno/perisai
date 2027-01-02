"use client";

import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import { Button } from "@/components/shared/Button";
import Image from "next/image";

const digit: CSSProperties = {
  fontSize: "clamp(96px, 18vw, 240px)",
  fontWeight: 600,
  lineHeight: 1,
  color: "#24155c",
  textShadow: "0 8px 0 #d9d6ea",
};

const halo: CSSProperties = {
  width: "clamp(110px, 17vw, 230px)",
  height: "clamp(110px, 17vw, 230px)",
  flex: "none",
  borderRadius: "50%",
  background: "#fff",
  boxShadow: "0 0 0 12px rgba(103,65,239,.18), 0 0 0 26px rgba(103,65,239,.08)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export default function NotFound() {
  const router = useRouter();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        color: "#0d0f14",
      }}
      className="max-h-screen justify-center md:pt-12 md:pb-8"
    >
      <main
        style={{
          flex: 1,
          margin: "0 16px 16px",
          padding: "32px 24px",
          borderRadius: 32,
          border: "1px solid #e8e8ec",
          background:
            "radial-gradient(#dcdde2 1px, transparent 1.5px) 0 0 / 10px 10px, #fbfbfc",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 20,
        }}
      >
        <div
          role="img"
          aria-label="404"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(12px, 2vw, 28px)",
          }}
        >
          <span style={digit}>4</span>
          <div style={halo}>
            <Image
              src="/img/domi-maskot.svg"
              width={100}
              height={100}
              alt=""
              style={{ width: "82%", height: "82%" }}
            />
          </div>
          <span style={digit}>4</span>
        </div>

        <svg
          viewBox="0 0 600 80"
          fill="none"
          aria-hidden="true"
          style={{
            width: "100%",
            maxWidth: 600,
            height: "auto",
            marginTop: 16,
          }}
        >
          <path
            d="M10 50C90 10 160 70 250 40"
            stroke="#d9d6ea"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M360 44C440 70 510 10 590 34"
            stroke="#d9d6ea"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M10 50C90 10 160 70 250 40M360 44C440 70 510 10 590 34"
            stroke="#fff"
            strokeWidth="3"
            strokeDasharray="10 12"
          />
          <circle
            cx="305"
            cy="42"
            r="26"
            fill="#fdf08a"
            stroke="#a8700d"
            strokeWidth="3"
          />
          <text
            x="305"
            y="52"
            textAnchor="middle"
            fontSize="28"
            fontWeight="700"
            fill="#5a3b00"
          >
            ?
          </text>
        </svg>

        <h1
          style={{
            margin: 0,
            fontSize: "clamp(30px, 4vw, 48px)",
            fontWeight: 500,
            lineHeight: 1.15,
          }}
        >
          Kamu keluar dari jalur
        </h1>
        <p
          style={{
            margin: 0,
            maxWidth: 460,
            fontSize: 18,
            lineHeight: 1.6,
            color: "#555",
          }}
        >
          Halaman yang kamu cari tidak ada atau sudah dipindahkan. Ini bukan
          salahmu.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <Button
            type="button"
            onClick={() => router.back()}
          >
            Kembali
          </Button>
        </div>

        <p style={{ margin: "8px 0 0", fontSize: 14, color: "#555" }}>
          Sedang tidak aman? Hubungi SAPA 129 atau 112.
        </p>
      </main>
    </div>
  );
}
