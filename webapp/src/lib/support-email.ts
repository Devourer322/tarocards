/** Public support / privacy contact shown on legal pages (e.g. Play Store delete URL). */
export function getPublicSupportEmail(): string | null {
  const value = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim();
  return value && value.includes("@") ? value : null;
}