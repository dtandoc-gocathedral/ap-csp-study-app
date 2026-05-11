import { cn } from "@/lib/utils";

interface TeacherDisplayLayoutProps {
  enabled: boolean;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function TeacherDisplayLayout({
  enabled,
  children,
  title,
  subtitle,
}: TeacherDisplayLayoutProps) {
  return (
    <div
      className={cn(
        "rounded-[2rem] bg-white/80 backdrop-blur-sm",
        enabled && "border border-[var(--color-gold)] p-6 shadow-[0_24px_80px_rgba(15,23,42,0.14)]",
      )}
    >
      {enabled && (title || subtitle) ? (
        <div className="mb-6">
          {title ? <h2 className="text-3xl font-semibold text-slate-950">{title}</h2> : null}
          {subtitle ? <p className="mt-2 text-lg text-slate-600">{subtitle}</p> : null}
        </div>
      ) : null}
      <div className={cn(enabled && "text-lg [&_button]:text-base [&_td]:text-lg [&_th]:text-base")}>
        {children}
      </div>
    </div>
  );
}
