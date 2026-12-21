export function isMobileAuthEnabled(): boolean {
  return process.env.MOBILE_AUTH_ENABLED !== "false";
}