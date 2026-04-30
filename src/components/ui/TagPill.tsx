interface Props {
  children: React.ReactNode;
  tone?: "default" | "primary" | "muted";
  className?: string;
}

export function TagPill({ children, tone = "default", className }: Props) {
  const styles =
    tone === "primary"
      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300"
      : tone === "muted"
        ? "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300"
        : "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-[3px] text-[11px] font-medium ${styles} ${className ?? ""}`}
    >
      {children}
    </span>
  );
}

