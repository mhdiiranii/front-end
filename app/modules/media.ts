import type { MediaRow } from "./database";
import type { ImageData } from "./types";

const FALLBACK_IMAGE = "/home/Hero.webp";
const MEDIA_BUCKET = "media";

type MediaMetadata = Pick<
  MediaRow,
  "storage_path" | "alt_text" | "caption" | "credit"
>;

export function getMediaPublicUrl(storagePath: string): string | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!supabaseUrl || !storagePath) {
    return null;
  }

  if (/^https?:\/\//i.test(storagePath) || storagePath.startsWith("/")) {
    return storagePath;
  }

  // Seed rows created before the media fix still start with "sample/", while
  // the files live at the bucket root (for example: book.jpg).
  const normalizedPath = storagePath
    .replace(/^\/+/, "")
    .replace(/^sample\//, "");

  const encodedPath = normalizedPath
    .split("/")
    .filter(Boolean)
    .map(encodeURIComponent)
    .join("/");

  return `${supabaseUrl.replace(/\/+$/, "")}/storage/v1/object/public/${MEDIA_BUCKET}/${encodedPath}`;
}

export function mapImage(
  media: MediaMetadata | null | undefined,
  fallbackAlt: string,
): ImageData {
  const src = media?.storage_path
    ? getMediaPublicUrl(media.storage_path)
    : null;

  return {
    src: src ?? FALLBACK_IMAGE,
    alt: media?.alt_text ?? fallbackAlt,
    caption: media?.caption ?? null,
    credit: media?.credit ?? null,
  };
}
