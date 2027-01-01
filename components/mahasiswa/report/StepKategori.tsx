"use client";

import { OptionCard } from "@/components/shared/OptionCard";
import { TextLink } from "@/components/shared/TextLink";
import { kategoriOptions } from "./options";

type StepKategoriProps = {
  value: string;
  onChange: (value: string) => void;
};

export function StepKategori({ value, onChange }: StepKategoriProps) {
  return (
    <>
      <h2 className="m-0 text-left text-[22px] font-semibold">Apa yang terjadi?</h2>

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-3 text-[15px] font-medium">Pilih satu kategori</legend>
        <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          {kategoriOptions.map((option) => (
            <OptionCard
              key={option.value}
              name="kategori_id"
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
            >
              <strong>{option.label}</strong>
              <span className="block text-sm font-normal text-[#555]">{option.description}</span>
            </OptionCard>
          ))}
        </div>
      </fieldset>

      <TextLink href="/jenis">Pelajari tiap kategori →</TextLink>
    </>
  );
}
