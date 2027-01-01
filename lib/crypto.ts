import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const ALGO = "aes-256-gcm";

export function getKey(): Buffer {
  const raw = process.env.PPKPT_ENC_KEY;
  if (!raw) {
    throw new Error("PPKPT_ENC_KEY tidak tersedia");
  }

  const key = Buffer.from(raw, "base64");
  if (key.length !== 32) {
    throw new Error("PPKPT_ENC_KEY harus 32 byte (base64 dari 32 byte acak)");
  }
  return key;
}

export function encrypt(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGO, getKey(), iv);

  const enc = Buffer.concat([cipher.update(plain, "utf-8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return [iv, tag, enc].map((b) => b.toString("base64")).join(".");
}

export function decrypt(payload: string | null | undefined): string | null {
  if (!payload) return null;

  const [ivB64, tagB64, dataB64] = payload.split(".");
  try {
    const decipher = createDecipheriv(
      ALGO,
      getKey(),
      Buffer.from(ivB64, "base64"),
    );
    decipher.setAuthTag(Buffer.from(tagB64, "base64"));
    return Buffer.concat([
      decipher.update(Buffer.from(dataB64, "base64")),
      decipher.final(),
    ]).toString("utf-8");
  } catch {
    return null;
  }
}

export function encryptOptional(
  value: string | null | undefined,
): string | null {
  const v = value?.trim();
  return v ? encrypt(v) : null;
}
