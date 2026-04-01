/**
 * Turns categories.json description HTML into short plain text for sub-filter hints; empty if no real copy.
 */

export function plainTextFromCategoryDescription(
  html: string | null | undefined
): string | null {
  if (!html || !html.trim()) return null;
  const text = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > 0 ? text : null;
}
