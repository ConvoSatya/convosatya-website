"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface AvatarPreset {
  id: string;
  url: string;
}

const OUTPUT_SIZE = 400; // exported square edge (matches the server's AVATAR_SIZE)
const VIEWPORT = 280; // on-screen crop square in CSS px
const MAX_ZOOM = 3;
const MAX_BYTES = 5 * 1024 * 1024;

function supportsWebp(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return canvas.toDataURL("image/webp").startsWith("data:image/webp");
  } catch {
    return false;
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load image."));
    image.src = src;
  });
}

interface Offset {
  x: number;
  y: number;
}

// Facebook/Instagram-style square cropper: the picture pans behind a fixed
// square window and zooms with the slider or the wheel. On confirm the visible
// region is drawn to a canvas and exported as a WebP (JPEG fallback) File.
function AvatarCropper({
  src,
  onCancel,
  onConfirm,
}: {
  src: string;
  onCancel: () => void;
  onConfirm: (file: File) => void;
}) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [baseScale, setBaseScale] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [error, setError] = useState("");
  const dragRef = useRef<{
    px: number;
    py: number;
    ox: number;
    oy: number;
  } | null>(null);

  const clamp = useCallback(
    (next: Offset, z: number): Offset => {
      if (!image) return next;
      const dispW = image.naturalWidth * baseScale * z;
      const dispH = image.naturalHeight * baseScale * z;
      return {
        x: Math.min(0, Math.max(VIEWPORT - dispW, next.x)),
        y: Math.min(0, Math.max(VIEWPORT - dispH, next.y)),
      };
    },
    [image, baseScale]
  );

  useEffect(() => {
    let alive = true;
    loadImage(src)
      .then((img) => {
        if (!alive) return;
        const bs = VIEWPORT / Math.min(img.naturalWidth, img.naturalHeight);
        setImage(img);
        setBaseScale(bs);
        setZoom(1);
        setOffset({
          x: (VIEWPORT - img.naturalWidth * bs) / 2,
          y: (VIEWPORT - img.naturalHeight * bs) / 2,
        });
      })
      .catch(() => setError("Could not load that image. Try another."));
    return () => {
      alive = false;
    };
  }, [src]);

  function applyZoom(z: number) {
    if (!image) return;
    const next = Math.min(MAX_ZOOM, Math.max(1, z));
    const center = VIEWPORT / 2;
    const ratio = next / zoom;
    const shifted = {
      x: center - (center - offset.x) * ratio,
      y: center - (center - offset.y) * ratio,
    };
    setZoom(next);
    setOffset(clamp(shifted, next));
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      px: event.clientX,
      py: event.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) return;
    setOffset(
      clamp(
        {
          x: drag.ox + (event.clientX - drag.px),
          y: drag.oy + (event.clientY - drag.py),
        },
        zoom
      )
    );
  }

  function onPointerUp() {
    dragRef.current = null;
  }

  function onWheel(event: React.WheelEvent<HTMLDivElement>) {
    applyZoom(zoom - event.deltaY * 0.0015);
  }

  function confirm() {
    if (!image) return;
    const effective = baseScale * zoom;
    const sourceSize = VIEWPORT / effective;
    const sourceX = -offset.x / effective;
    const sourceY = -offset.y / effective;

    const canvas = document.createElement("canvas");
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setError("Image processing isn't available in this browser.");
      return;
    }
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(
      image,
      sourceX,
      sourceY,
      sourceSize,
      sourceSize,
      0,
      0,
      OUTPUT_SIZE,
      OUTPUT_SIZE
    );

    const type = supportsWebp() ? "image/webp" : "image/jpeg";
    const ext = type === "image/webp" ? "webp" : "jpg";
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError("Could not process that image. Try another.");
          return;
        }
        onConfirm(new File([blob], `avatar.${ext}`, { type }));
      },
      type,
      0.85
    );
  }

  const dispW = image ? image.naturalWidth * baseScale * zoom : 0;
  const dispH = image ? image.naturalHeight * baseScale * zoom : 0;

  return (
    <div className="avatar-cropper">
      <h3 className="avatar-cropper-title">Position your picture</h3>
      {error ? (
        <p className="avatar-cropper-error">{error}</p>
      ) : (
        <>
          <div
            className="avatar-cropper-stage"
            style={{ width: VIEWPORT, height: VIEWPORT, touchAction: "none" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onWheel={onWheel}
          >
            {image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="avatar-cropper-img"
                src={src}
                alt=""
                draggable={false}
                style={{
                  width: dispW,
                  height: dispH,
                  transform: `translate(${offset.x}px, ${offset.y}px)`,
                }}
              />
            )}
            <div className="avatar-cropper-ring" aria-hidden="true" />
          </div>
          <input
            type="range"
            min={1}
            max={MAX_ZOOM}
            step={0.01}
            value={zoom}
            onChange={(event) => applyZoom(parseFloat(event.target.value))}
            aria-label="Zoom"
            className="avatar-cropper-zoom"
          />
        </>
      )}
      <div className="avatar-cropper-actions">
        <button type="button" className="avatar-cropper-cancel" onClick={onCancel}>
          Back
        </button>
        <button
          type="button"
          className="avatar-cropper-save"
          onClick={confirm}
          disabled={!image || Boolean(error)}
        >
          Use picture
        </button>
      </div>
    </div>
  );
}

// Minimal agent-picture control: a single clickable circle. Clicking it opens a
// popup where the user uploads a photo from their device (then crops/positions
// it) or picks one of the bundled default images. The parent receives a ready
// File via onSelect and decides whether to upload now or stash it for creation.
export default function AgentAvatarPicker({
  presets,
  value,
  currentUrl,
  initial,
  busy,
  removable,
  onSelect,
  onRemove,
}: {
  presets: AvatarPreset[];
  value?: File | null;
  currentUrl?: string;
  initial?: string;
  busy?: boolean;
  removable?: boolean;
  onSelect: (file: File) => void;
  onRemove?: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!value) {
      setPreviewUrl("");
      return;
    }
    const url = URL.createObjectURL(value);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [value]);

  const preview = previewUrl || currentUrl || "";

  function openChooser() {
    if (busy) return;
    setError("");
    setOpen(true);
  }

  function closeChooser() {
    if (cropSrc) URL.revokeObjectURL(cropSrc);
    setCropSrc(null);
    setOpen(false);
  }

  function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setError("Image is too large (max 5 MB).");
      return;
    }
    setError("");
    setCropSrc(URL.createObjectURL(file));
  }

  function backToChooser() {
    if (cropSrc) URL.revokeObjectURL(cropSrc);
    setCropSrc(null);
  }

  function handleCropConfirm(file: File) {
    if (cropSrc) URL.revokeObjectURL(cropSrc);
    setCropSrc(null);
    setOpen(false);
    onSelect(file);
  }

  async function pickPreset(preset: AvatarPreset) {
    setError("");
    try {
      const response = await fetch(preset.url);
      if (!response.ok) throw new Error();
      const blob = await response.blob();
      const type = blob.type || "image/webp";
      const ext = type.includes("png")
        ? "png"
        : type.includes("jpeg")
        ? "jpg"
        : "webp";
      setOpen(false);
      onSelect(new File([blob], `preset-${preset.id}.${ext}`, { type }));
    } catch {
      setError("Could not load that image. Try another.");
    }
  }

  function handleRemove() {
    setOpen(false);
    onRemove?.();
  }

  return (
    <div className="avatar-picker">
      <button
        type="button"
        className="avatar-picker-trigger"
        onClick={openChooser}
        disabled={busy}
        aria-label="Change agent picture"
        title="Change picture"
      >
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="avatar avatar-lg avatar-img" src={preview} alt="" />
        ) : (
          <span className="avatar avatar-lg" aria-hidden="true">
            {initial || "?"}
          </span>
        )}
      </button>

      {open && (
        <div
          className="avatar-cropper-overlay"
          role="dialog"
          aria-modal="true"
          onClick={closeChooser}
        >
          <div
            className="avatar-modal"
            onClick={(event) => event.stopPropagation()}
          >
            {cropSrc ? (
              <AvatarCropper
                src={cropSrc}
                onCancel={backToChooser}
                onConfirm={handleCropConfirm}
              />
            ) : (
              <div className="avatar-chooser">
                <h3 className="avatar-cropper-title">Agent picture</h3>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  style={{ display: "none" }}
                  onChange={onFileChange}
                />
                <button
                  type="button"
                  className="avatar-chooser-upload"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={busy}
                >
                  Upload a photo
                </button>

                <p className="avatar-chooser-or">or pick a default</p>
                <div className="avatar-preset-grid">
                  {presets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className="avatar-preset"
                      disabled={busy}
                      onClick={() => pickPreset(preset)}
                      title="Use this picture"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={preset.url} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>

                {error && <p className="avatar-picker-error">{error}</p>}

                <div className="avatar-cropper-actions">
                  {removable && onRemove && (
                    <button
                      type="button"
                      className="avatar-cropper-cancel"
                      onClick={handleRemove}
                      disabled={busy}
                    >
                      Remove
                    </button>
                  )}
                  <button
                    type="button"
                    className="avatar-cropper-cancel"
                    onClick={closeChooser}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
