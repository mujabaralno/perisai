import Link from "next/link";

export function AppFooter() {
  return (
    <footer className="flex flex-wrap justify-between gap-3 border-t border-[#e8e8ec] px-6 py-6 text-sm text-[#555] md:px-12">
      <span>© 2026 Perisai, Satgas PPKPT [NAMA KAMPUS]</span>
      <Link href="/privasi" className="hover:opacity-80">
        Kebijakan privasi
      </Link>
    </footer>
  );
}
