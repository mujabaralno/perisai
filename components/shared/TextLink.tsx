import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function TextLink({ href, children, className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center font-semibold text-[#4a2aae] hover:opacity-80 ${className}`}
    >
      {children}
    </Link>
  );
}
