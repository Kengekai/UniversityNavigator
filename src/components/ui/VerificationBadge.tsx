import type { VerificationStatus } from "@/data/shared";

interface Props {
  status: VerificationStatus;
  className?: string;
}

export function VerificationBadge({ status, className }: Props) {
  const { label, color, bg, dot } = getStyles(status);
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-[3px] text-[11px] font-medium ${bg} ${color} ${className ?? ""}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

function getStyles(status: VerificationStatus) {
  switch (status) {
    case "verified":
      return {
        label: "Verified",
        bg: "bg-emerald-50 dark:bg-emerald-950/40",
        color: "text-emerald-700 dark:text-emerald-300",
        dot: "bg-emerald-500",
      };
    case "needs-check":
      return {
        label: "Needs check",
        bg: "bg-amber-50 dark:bg-amber-950/40",
        color: "text-amber-700 dark:text-amber-300",
        dot: "bg-amber-500",
      };
    case "user-provided":
      return {
        label: "User-provided",
        bg: "bg-sky-50 dark:bg-sky-950/40",
        color: "text-sky-700 dark:text-sky-300",
        dot: "bg-sky-500",
      };
    case "unverified":
    default:
      return {
        label: "Unverified / anecdotal",
        bg: "bg-rose-50 dark:bg-rose-950/40",
        color: "text-rose-700 dark:text-rose-300",
        dot: "bg-rose-500",
      };
  }
}

