"use client";
import { useState, useEffect, useRef } from "react";
import {
  Download,
  ImagePlus,
  ChevronsLeftRight,
  RotateCcw,
} from "lucide-react";
import {
  validate,
  formats,
  encode,
  fileSize,
  change,
  type Format,
} from "@/lib/compression";
import styles from "./compressor.module.css";

type Source = { file: File; image: HTMLImageElement };
type Result = Awaited<ReturnType<typeof encode>> & { url: string };

async function sample() {
  const response = await fetch("/summit.webp");
  if (!response.ok) throw new Error("Sample unavailable");
  return new File([await response.blob()], "summit.webp", {
    type: "image/webp",
  });
}

export function Compressor() {
  const [source, setSource] = useState<Source>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const loading = useRef(false);
  const url = useRef("");
  useEffect(() => () => URL.revokeObjectURL(url.current), []);

  async function open(files?: FileList) {
    if (loading.current) return;
    if (files && files.length !== 1) {
      setError("Choose one image at a time.");
      return;
    }
    loading.current = true;
    setBusy(true);
    setError("");
    try {
      const file = files ? files[0] : await sample();
      const warning = validate(file);
      if (warning) {
        setError(warning);
        return;
      }
      const image = new Image();
      url.current = URL.createObjectURL(file);
      image.src = url.current;
      await image.decode();
      if (
        image.naturalWidth * image.naturalHeight > 32_000_000 ||
        Math.max(image.naturalWidth, image.naturalHeight) > 16384
      ) {
        URL.revokeObjectURL(url.current);
        setError(
          "Choose a smaller photo (up to 32 megapixels and 16,384 pixels per edge).",
        );
        return;
      }
      setSource({ image, file });
    } catch {
      URL.revokeObjectURL(url.current);
      setError(
        files
          ? "Couldn’t read that image. Try another file."
          : "Couldn’t load the sample. Choose an image instead.",
      );
    } finally {
      loading.current = false;
      setBusy(false);
    }
  }
  if (source)
    return (
      <Editor
        source={source}
        reset={() => {
          URL.revokeObjectURL(url.current);
          setSource(undefined);
        }}
      />
    );
  return (
    <div
      className={styles.drop}
      data-drag={drag}
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        void open(e.dataTransfer.files);
      }}
    >
      <ImagePlus size={42} strokeWidth={1.4} className="text-[var(--accent)]" />
      <h2>{busy ? "Opening image…" : "Drop an image here"}</h2>
      <p className="muted text-sm">
        Choose a still JPEG, PNG or WebP image up to 25 MB.
      </p>
      <input
        ref={picker}
        type="file"
        hidden
        accept={Object.keys(formats).join(",")}
        onChange={(e) => {
          if (e.target.files?.length) void open(e.target.files);
          e.target.value = "";
        }}
      />
      <button
        className="button mt-4"
        disabled={busy}
        onClick={() => picker.current?.click()}
      >
        Choose image
      </button>
      <button
        className="text-sm underline underline-offset-4"
        disabled={busy}
        onClick={() => open()}
      >
        Try a sample
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

function Editor({ source, reset }: { source: Source; reset: () => void }) {
  const { image, file } = source;
  const [format, setFormat] = useState<Format>("image/webp");
  const [quality, setQuality] = useState(75);
  const [limit, setLimit] = useState(1920);
  const [split, setSplit] = useState(50);
  const [result, setResult] = useState<Result>();
  const [error, setError] = useState("");
  const longest = Math.max(image.naturalWidth, image.naturalHeight);

  useEffect(() => {
    let cancelled = false;
    let url = "";
    const timer = setTimeout(async () => {
      try {
        const output = await encode(image, format, quality, limit);
        if (cancelled) return;
        url = URL.createObjectURL(output.blob);
        setResult({ ...output, url });
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Try a smaller size.");
      }
    }, 180);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (url) URL.revokeObjectURL(url);
    };
  }, [image, format, quality, limit]);

  function invalidate() {
    setResult(undefined);
    setError("");
  }
  const filename =
    file.name.replace(/\.[^.]*$/, "") + "-compressed." + format.split("/")[1];
  return (
    <>
      <div className="mb-5 flex items-center gap-4 justify-between text-sm">
        <span className="truncate">
          {file.name} ({fileSize(file.size)})
        </span>
        <button className="action shrink-0" onClick={reset}>
          <RotateCcw size={15} />
          Start over
        </button>
      </div>
      <div className={styles.editor}>
        <div>
          <div
            className={styles.preview}
            style={{ backgroundImage: "url(" + image.src + ")" }}
          >
            {result && (
              <>
                <div
                  className={styles.overlay}
                  style={{
                    backgroundImage: "url(" + result.url + ")",
                    clipPath: `inset(0 0 0 ${split}%)`,
                  }}
                />
                <div className={styles.handle} style={{ left: split + "%" }}>
                  <ChevronsLeftRight />
                </div>
                <input
                  type="range"
                  aria-label="Original image visible"
                  aria-valuetext={split + " percent"}
                  min="0"
                  max="100"
                  value={split}
                  onChange={(e) => setSplit(e.target.valueAsNumber)}
                />
              </>
            )}
          </div>
          <div className="flex justify-between text-xs muted mt-3 gap-2">
            <span>
              Original {image.naturalWidth} × {image.naturalHeight}
            </span>
            {result && (
              <span>
                Output {result.width} × {result.height}
              </span>
            )}
          </div>
        </div>
        <div className={styles.settings}>
          <label>
            Format
            <select
              value={format}
              onChange={(e) => {
                invalidate();
                setFormat(e.target.value as Format);
              }}
            >
              {Object.entries(formats).map(([mime, label]) => (
                <option key={mime} value={mime}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          {format === "image/jpeg" && (
            <p className="muted">Transparent areas become white.</p>
          )}
          <label>
            Longest edge
            <select
              value={limit}
              onChange={(e) => {
                invalidate();
                setLimit(Number(e.target.value));
              }}
            >
              {[800, 1200, 1920, 2560, 3840].map((n) => (
                <option key={n} value={n}>
                  {n} px max
                </option>
              ))}
              <option value={Infinity}>Original ({longest} px)</option>
            </select>
          </label>
          {format !== "image/png" ? (
            <div>
              <label className="flex justify-between" htmlFor="quality">
                Quality <span>{quality}%</span>
              </label>
              <input
                className="w-full mt-2"
                type="range"
                min="1"
                max="100"
                id="quality"
                value={quality}
                onChange={(e) => {
                  invalidate();
                  setQuality(e.target.valueAsNumber);
                }}
              />
            </div>
          ) : (
            <p className="muted">PNG encodes the resized pixels losslessly.</p>
          )}
          <div aria-live="polite" className="border-t pt-4">
            {error ||
              (!result ? (
                "Compressing…"
              ) : (
                <>
                  <strong className="text-xl">
                    {fileSize(result.blob.size)}
                  </strong>{" "}
                  ({change(file.size, result.blob.size)})
                  {result.blob.size >= file.size && (
                    <p className="mt-2 muted">
                      The original is just as small or smaller. Try reducing the
                      size or quality.
                    </p>
                  )}
                </>
              ))}
          </div>
          {result && (
            <a
              className="button justify-center"
              href={result.url}
              download={filename}
            >
              <Download size={17} />
              Download {formats[format]}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
