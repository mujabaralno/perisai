import { LockIcon } from "@/components/shared/icons";

type LockedFeatureCardProps = {
  title: string;
  description: string;
};

export function LockedFeatureCard({ title, description }: LockedFeatureCardProps) {
  return (
    <div className="rounded-[18px] border-2 border-dashed border-[#cfd3dc] bg-[#f5f6f8] p-7">
      <LockIcon className="h-7 w-7 text-[#6b6880]" />
      <h3 className="mt-3 text-xl font-semibold">{title}</h3>
      <p className="mt-1.5 leading-[1.6] text-[#555]">{description}</p>
      <p className="mt-3 text-sm font-semibold">Terbuka setelah akun terverifikasi</p>
    </div>
  );
}
