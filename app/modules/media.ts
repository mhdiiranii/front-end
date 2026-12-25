import type { MediaRow } from "./database";
import type { ImageData } from "./types";

// Uploaded media files are not available in Storage yet, so every image falls
// back to the local hero while text metadata still comes from `media` rows.
const FALLBACK_IMAGE = "/home/Hero.webp";

type MediaMetadata = Pick<
  MediaRow,
  "storage_path" | "alt_text" | "caption" | "credit"
>;

export function mapImage(
  media: MediaMetadata | null | undefined,
  fallbackAlt: string,
): ImageData {
  return {
    src: FALLBACK_IMAGE,
    alt: media?.alt_text ?? fallbackAlt,
    caption: media?.caption ?? null,
    credit: media?.credit ?? null,
  };
}
