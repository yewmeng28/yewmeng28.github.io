import {
  ALL_FORMATS,
  BlobSource,
  BufferTarget,
  Conversion,
  ConversionCanceledError,
  Input,
  MkvOutputFormat,
  MovOutputFormat,
  Mp4OutputFormat,
  Output,
  WebMOutputFormat,
  QUALITY_HIGH,
  QUALITY_LOW,
  QUALITY_MEDIUM,
  type Quality,
} from "mediabunny";

export type VideoCompressionLevel = "low" | "medium" | "high";

// "high" compression = smallest file, lowest visual quality.
export const VIDEO_PRESETS: Record<
  VideoCompressionLevel,
  { label: string; quality: Quality }
> = {
  low: { label: "Light (best quality)", quality: QUALITY_HIGH },
  medium: { label: "Balanced", quality: QUALITY_MEDIUM },
  high: { label: "Maximum (smallest file)", quality: QUALITY_LOW },
};

export type VideoContainer = "mp4" | "webm" | "mov" | "mkv";

export const VIDEO_CONTAINERS: Record<
  VideoContainer,
  { label: string; ext: string; mime: string; create: () => Mp4OutputFormat | WebMOutputFormat | MovOutputFormat | MkvOutputFormat }
> = {
  mp4: { label: "MP4 (H.264, plays everywhere)", ext: "mp4", mime: "video/mp4", create: () => new Mp4OutputFormat() },
  webm: { label: "WebM (VP9, great for the web)", ext: "webm", mime: "video/webm", create: () => new WebMOutputFormat() },
  mov: { label: "MOV (QuickTime)", ext: "mov", mime: "video/quicktime", create: () => new MovOutputFormat() },
  mkv: { label: "MKV (Matroska)", ext: "mkv", mime: "video/x-matroska", create: () => new MkvOutputFormat() },
};

/**
 * Input containers that can be opened (MP4, MOV, WebM, MKV, MPEG-TS, Ogg and
 * others). AVI, WMV and FLV can't be read, and a file also fails if this
 * browser can't decode its codec (commonly HEVC/H.265 or ProRes).
 */
export const VIDEO_INPUT_EXTENSIONS = [
  "mp4", "m4v", "mov", "webm", "mkv", "ts", "mts", "m2ts", "ogv", "ogg", "3gp", "3g2",
];
export const VIDEO_ACCEPT = ["video/*", ...VIDEO_INPUT_EXTENSIONS.map((e) => `.${e}`)].join(",");

export function isVideoFile(file: File): boolean {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return file.type.startsWith("video/") || VIDEO_INPUT_EXTENSIONS.includes(ext);
}

export { ConversionCanceledError };

/** Whether this browser exposes the WebCodecs API the compressor relies on. */
export const isVideoCompressionSupported =
  typeof VideoEncoder !== "undefined" && typeof VideoDecoder !== "undefined";

export interface VideoCompression {
  /** Resolves with the compressed MP4. Rejects with ConversionCanceledError if cancelled. */
  result: Promise<Blob>;
  cancel: () => Promise<void>;
}

/**
 * Re-encodes a video in the browser with WebCodecs (hardware accelerated where
 * available) and writes the chosen container. The whole output is held in memory.
 *
 * @param container Output file type; the codecs are chosen to suit it.
 * @param maxHeight Downscale to at most this height in pixels; 0 keeps the original.
 */
export async function startVideoCompression(
  file: File,
  level: VideoCompressionLevel,
  maxHeight: number,
  container: VideoContainer,
  onProgress?: (progress: number) => void
): Promise<VideoCompression> {
  const input = new Input({
    source: new BlobSource(file),
    formats: ALL_FORMATS,
  });
  const output = new Output({
    format: VIDEO_CONTAINERS[container].create(),
    target: new BufferTarget(),
  });

  const conversion = await Conversion.init({
    input,
    output,
    video: (track) => ({
      // Never upscale; width follows the height to keep the aspect ratio.
      height: maxHeight ? Math.min(maxHeight, track.displayHeight) : undefined,
      quality: VIDEO_PRESETS[level].quality,
      forceTranscode: true,
    }),
    audio: { quality: VIDEO_PRESETS[level].quality, forceTranscode: true },
  });

  if (!conversion.isValid) {
    const reasons = [...new Set(conversion.discardedTracks.map((t) => t.reason))];
    throw new Error(
      `This video can't be compressed in this browser (${reasons.join(", ") || "unsupported format"}).`
    );
  }

  conversion.onProgress = onProgress;

  return {
    cancel: () => conversion.cancel(),
    result: conversion.execute().then(() => {
      const buffer = output.target.buffer;
      if (!buffer) throw new Error("The compressed video was empty.");
      return new Blob([buffer], { type: VIDEO_CONTAINERS[container].mime });
    }),
  };
}
