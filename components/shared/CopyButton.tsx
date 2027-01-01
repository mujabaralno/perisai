"use client";

import { useState } from "react";
import { Button } from "./Button";

type CopyButtonProps = {
  value: string;
  className?: string;
};

export function CopyButton({ value, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Button type="button" variant="secondary" onClick={handleCopy} className={className}>
      {copied ? "Tersalin" : "Salin kode"}
    </Button>
  );
}
