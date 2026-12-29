type TocItem = {
  href: string;
  label: string;
};

type TocNavProps = {
  items: TocItem[];
  ariaLabel?: string;
  className?: string;
};

export function TocNav({ items, ariaLabel = "Daftar isi", className = "" }: TocNavProps) {
  return (
    <nav aria-label={ariaLabel} className={`flex flex-col text-[15px] ${className}`}>
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="flex min-h-11 items-center gap-3 hover:opacity-80"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
