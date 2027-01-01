"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { Button } from "@/components/shared/Button";

const acceptTypes = ["image/jpeg", "image/png", "image/webp", "application/pdf", "video/mp4"];
const maxSize = 25 * 1024 * 1024;

function formatSize(bytes: number) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

type StepBuktiProps = {
  files: File[];
  onChange: (files: File[]) => void;
};

export function StepBukti({ files, onChange }: StepBuktiProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function addFiles(selected: File[]) {
    const accepted: File[] = [];
    let rejected = false;

    for (const file of selected) {
      if (!acceptTypes.includes(file.type) || file.size > maxSize) {
        rejected = true;
        continue;
      }
      accepted.push(file);
    }

    setError(rejected ? "Ada file yang ditolak (format atau ukuran tidak didukung)." : null);
    if (accepted.length > 0) onChange([...files, ...accepted]);
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    addFiles(Array.from(e.target.files ?? []));
    e.target.value = "";
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    addFiles(Array.from(e.dataTransfer.files ?? []));
  }

  return (
    <>
      <h2 className="m-0 text-left text-[22px] font-semibold">Bukti (opsional)</h2>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="rounded-2xl border-2 border-dashed border-[#cfd3dc] bg-[#f5f6f8] px-5 py-10 text-center"
      >
        <p className="leading-[1.6] text-[#555]">Seret file ke sini, atau</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={acceptTypes.join(",")}
          onChange={handleInputChange}
          className="hidden"
          id="bukti-files"
        />
        <Button
          type="button"
          variant="secondary"
          onClick={() => inputRef.current?.click()}
          className="mt-3"
        >
          Pilih file
        </Button>
        <p className="mt-3 text-[13px] leading-[1.6] text-[#555]">
          jpg, png, webp, pdf, mp4 · maks. 25 MB per file
        </p>
      </div>

      {error && (
        <p role="alert" className="-mt-2 text-[13px] leading-[1.6] text-[#b3261e]">
          {error}
        </p>
      )}

      {files.length > 0 && (
        <ul className="m-0 list-none p-0">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-3 border-t border-[#eee] py-2.5"
            >
              <span>
                <strong>{file.name}</strong>
                <span className="block text-[13px] leading-[1.6] text-[#555]">
                  {formatSize(file.size)}
                </span>
              </span>
              <Button
                type="button"
                variant="secondary"
                aria-label={`Hapus ${file.name}`}
                onClick={() => onChange(files.filter((_, i) => i !== index))}
              >
                Hapus
              </Button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
