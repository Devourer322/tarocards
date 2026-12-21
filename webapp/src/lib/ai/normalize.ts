export function normalizeAiText(text: string): string {
  return text.replace(/^["«]|["»]$/g, "").trim();
}
