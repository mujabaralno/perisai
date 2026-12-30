import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { TextField } from "@/components/shared/TextField";

const roleLabels: Record<string, string> = {
  mahasiswa: "Mahasiswa",
  pengelola: "Pengelola",
  satgas: "Satgas",
};

const statusLabels: Record<string, string> = {
  menunggu: "Menunggu verifikasi",
  terverifikasi: "Terverifikasi",
  ditolak: "Ditolak",
};

type ProfileCardProps = {
  profile: {
    full_name: string;
    nim: string | null;
    role: string;
    status_verifikasi: string;
  };
};

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <section id="profil">
      <Card padding="none" className="flex flex-col gap-5 p-8">
        <h2 className="m-0 text-left text-[32px] font-medium">Profilmu</h2>

        <div className="grid gap-4 sm:grid-cols-1">
          <TextField
            id="profile-name"
            label="Nama"
            defaultValue={profile.full_name}
            autoComplete="name"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <TextField id="profile-nim" label="NIM" defaultValue={profile.nim ?? ""} readOnly />
          <TextField
            id="profile-role"
            label="Peran"
            defaultValue={roleLabels[profile.role] ?? profile.role}
            readOnly
          />
          <TextField
            id="profile-status"
            label="Status akun"
            defaultValue={statusLabels[profile.status_verifikasi] ?? profile.status_verifikasi}
            readOnly
          />
        </div>

        <p className="text-sm leading-[1.6] text-[#555]">
          NIM, peran, dan status hanya bisa diubah pengelola. Ada data yang salah? Hubungi Satgas.
        </p>

        <Button type="button" className="self-start">
          Simpan perubahan
        </Button>
      </Card>
    </section>
  );
}
