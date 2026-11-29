import type { User } from "@supabase/supabase-js";

/**
 * Convert a user-entered name into a deterministic internal email address
 * so Supabase Email/Password auth works without asking the user for an email.
 */
export function nameToInternalEmail(rawName: string): string {
  const slug = rawName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "");

  if (slug.length < 2) {
    throw new Error("Nama minimal harus terdiri dari 2 huruf atau angka.");
  }

  return `${slug}@terramind.app`;
}

/** Return the user's display name from metadata, falling back to email prefix. */
export function getUserDisplayName(user: User): string {
  const fullName = user.user_metadata?.full_name;
  if (typeof fullName === "string" && fullName.trim().length > 0) {
    return fullName.trim();
  }
  return user.email?.split("@")[0] || "User";
}
