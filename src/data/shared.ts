export type VerificationStatus =
  | "verified"
  | "needs-check"
  | "user-provided"
  | "unverified";

export type MajorCategory = "CS" | "Finance" | "Engineering" | "Other";

export interface VerificationNote {
  text: string;
  status: VerificationStatus;
}

