export const formats = {
  "image/webp": "WebP",
  "image/jpeg": "JPEG",
  "image/png": "PNG",
};
export type Format = keyof typeof formats;

export function validate(file: Pick<File, "type" | "size">) {
  if (!Object.hasOwn(formats, file.type))
    return "Choose a JPEG, PNG or WebP file.";
  if (!file.size || file.size > 25_000_000)
    return "Choose a nonempty image up to 25 MB.";
}

export function dimensions(width: number, height: number, limit: number) {
  const scale = Math.min(1, limit / Math.max(width, height));
  return [width, height].map((n) => Math.max(1, Math.round(n * scale)));
}

export function fileSize(n: number) {
  if (n < 1000) return n + " B";
  return n < 1e6 ? (n / 1000).toFixed(1) + " KB" : (n / 1e6).toFixed(2) + " MB";
}
export function change(before: number, after: number) {
  if (before === after) return "Same size";
  const percent = Math.abs(((after - before) * 100) / before);
  return (
    (percent < 0.1 ? "<0.1" : percent.toFixed(1)) +
    "% " +
    (before > after ? "smaller" : "larger")
  );
}

export async function encode(
  image: HTMLImageElement,
  format: Format,
  quality: number,
  limit: number,
) {
  const [width, height] = dimensions(
    image.naturalWidth,
    image.naturalHeight,
    limit,
  );
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  try {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable. Try another browser.");
    if (format === "image/jpeg") {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, width, height);
    }
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, 0, 0, width, height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, format, quality / 100),
    );
    if (!blob) throw new Error("Encoding failed. Try a smaller size.");
    if (blob.type !== format)
      throw new Error(
        "This browser can't export " +
          formats[format] +
          ". Choose another format.",
      );
    return { blob, width, height };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}
