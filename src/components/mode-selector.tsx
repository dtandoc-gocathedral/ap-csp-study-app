import Link from "next/link";

interface ModeItem {
  href: string;
  title: string;
  description: string;
  eyebrow: string;
}

interface ModeSelectorProps {
  items: ModeItem[];
}

export function ModeSelector({ items }: ModeSelectorProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_56px_rgba(15,23,42,0.12)]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
            {item.eyebrow}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-slate-950">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        </Link>
      ))}
    </div>
  );
}
