const MEDIA_CDN_HOST = "cdn.barthkosi.com";

export function resolveWritingMediaSrc(src: string | undefined): string | null {
  if (!src) return null;
  const trimmed = src.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" || url.hostname !== MEDIA_CDN_HOST) {
      return null;
    }
    if (url.username || url.password || url.port) return null;
    return url.toString();
  } catch {
    return null;
  }
}
