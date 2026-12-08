export type ImageFormat = "image/jpeg" | "image/webp" | "image/png" | "image/avif";

export const IMAGE_FORMATS: Record<ImageFormat, { label: string; ext: string }> = {
  "image/jpeg": { label: "JPEG", ext: "jpg" },
  "image/webp": { label: "WebP (smaller)", ext: "webp" },
  "image/png": { label: "PNG (lossless, keeps transparency)", ext: "png" },
  // Only offered when this browser can encode it (see getEncodableFormats).
  "image/avif": { label: "AVIF (smallest, not in every browser)", ext: "avif" },
};

/**
 * Input formats we try to open. Whether one actually decodes depends on the
 * browser: HEIC/HEIF and TIFF open in Safari only, AVIF in current browsers.
 * RAW camera files, PSD, EPS and similar can't be opened at all.
 */
export const IMAGE_INPUT_EXTENSIONS = [
  "jpg", "jpeg", "png", "webp", "gif", "bmp", "avif", "svg", "ico", "heic", "heif", "tif", "tiff",
];
export const IMAGE_ACCEPT = ["image/*", ...IMAGE_INPUT_EXTENSIONS.map((e) => `.${e}`)].join(",");

export function isImageFile(file: File): boolean {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return file.type.startsWith("image/") || IMAGE_INPUT_EXTENSIONS.includes(ext);
}

/** Output formats this browser can really encode (canvas silently falls back to PNG otherwise). */
export async function getEncodableFormats(): Promise<ImageFormat[]> {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const checks = (Object.keys(IMAGE_FORMATS) as ImageFormat[]).map(
    async (format) => {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, format)
      );
      return blob?.type === format ? format : null;
    }
  );
  return (await Promise.all(checks)).filter((f): f is ImageFormat => f !== null);
}

interface Decoded {
  source: CanvasImageSource;
  width: number;
  height: number;
  close: () => void;
}

async function decodeImage(file: File): Promise<Decoded> {
  try {
    const bitmap = await createImageBitmap(file);
    return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() };
  } catch {
    // createImageBitmap rejects SVG (and a few others) that <img> can still draw.
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    // SVGs without a fixed size report 0; fall back to a sensible raster size.
    return {
      source: img,
      width: img.naturalWidth || 1024,
      height: img.naturalHeight || 1024,
      close: () => URL.revokeObjectURL(url),
    };
  } catch {
    URL.revokeObjectURL(url);
    const ext = file.name.split(".").pop()?.toUpperCase() ?? "this";
    throw new Error(
      `This browser can't open ${ext} images. HEIC/HEIF and TIFF only work in Safari, and RAW or PSD files need converting to JPEG or PNG first.`
    );
  }
}

export interface ImageOptions {
  format: ImageFormat;
  /** 0-1. Ignored for PNG, which is lossless. */
  quality: number;
  /** Longest side in pixels; 0 keeps the original size. */
  maxDimension: number;
}

/**
 * Re-encodes an image in the browser using a canvas. Animated images keep only
 * their first frame.
 */
export async function compressImage(
  file: File,
  { format, quality, maxDimension }: ImageOptions
): Promise<Blob> {
  const bitmap = await decodeImage(file);

  try {
    const scale = maxDimension
      ? Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height))
      : 1;

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));

    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas is not supported in this browser.");

    // JPEG has no alpha channel; paint white so transparency isn't black.
    if (format === "image/jpeg") {
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(bitmap.source, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, format, quality)
    );

    // Browsers silently fall back to PNG for formats they can't encode.
    if (!blob || blob.type !== format) {
      throw new Error(`This browser can't encode ${IMAGE_FORMATS[format].label}.`);
    }
    return blob;
  } finally {
    bitmap.close();
  }
}
