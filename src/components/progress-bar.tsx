import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  label?: string;
  colorClassName?: string;
  className?: string;
}

export function ProgressBar({
  value,
  label,
  colorClassName = "bg-[linear-gradient(90deg,var(--color-gold),var(--color-cyan))]",
  className,
}: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("space-y-2", className)}>
      {label ? (
        <div className="flex items-center justify-between text-sm font-medium text-slate-600">
          <span>{label}</span>
          <span>{Math.round(safeValue)}%</span>
        </div>
      ) : null}
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className={cn("h-full rounded-full transition-[width] duration-300", colorClassName)}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
