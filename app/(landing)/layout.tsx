import { Navbar } from "@/components/landing/Navbar";
import { LogoutButton } from "@/components/mahasiswa/LogoutButton";
import { ReactNode } from "react";

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Navbar right={<LogoutButton />} />
      <div>{children}</div>
    </div>
  );
}
