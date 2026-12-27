"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

type Props = {
  images: string[];
  title: string;
};

function Chevron({ direction }: { direction: "left" | "right" }) {
  const d = direction === "left" ? "M15 4l-7 8 7 8" : "M9 4l7 8-7 8";
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-10 w-10 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
      aria-hidden="true"
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-7 w-7 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
      aria-hidden="true"
    >
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

const isVideo = (src: string) => /\.(mp4|webm|mov)(\?.*)?$/i.test(src);

export default function ProjectGallery({ images, title }: Props) {
  const [index, setIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const startX = useRef<number | null>(null);
  const lastSwipe = useRef(0);

  const clamp = (value: number) =>
    Math.min(images.length - 1, Math.max(0, value));

  const go = (direction: number) => setIndex((current) => clamp(current + direction));
  const goLightbox = (direction: number) =>
    setLightboxIndex((current) => clamp(current + direction));

  const canPrev = index > 0;
  const canNext = index < images.length - 1;
  const canPrevLightbox = lightboxIndex > 0;
  const canNextLightbox = lightboxIndex < images.length - 1;

  const onPointerDown = (event: PointerEvent) => {
    if (images.length < 2) return;
    startX.current = event.clientX;
  };

  const onPointerUp = (event: PointerEvent) => {
    if (startX.current === null) return;
    const delta = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(delta) < 40) return;
    lastSwipe.current = Date.now();
    go(delta < 0 ? 1 : -1);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowLeft") goLightbox(-1);
      if (event.key === "ArrowRight") goLightbox(1);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const trackStyle = (active: number) => ({
    transform: `translate3d(-${active * 100}%, 0, 0)`,
    transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
    willChange: "transform",
  });

  return (
    <>
      <div
        className="mt-10 relative overflow-hidden rounded-3xl aspect-video border border-foreground/5 bg-black select-none touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
        onPointerLeave={() => (startX.current = null)}
      >
        <div className="flex h-full w-full" style={trackStyle(index)}>
          {images.map((src, i) => {
            if (isVideo(src)) {
              return (
                <div key={`${src}-${i}`} className="shrink-0 w-full h-full bg-black">
                  <video
                    src={src}
                    controls
                    muted
                    loop
                    playsInline
                    preload={i === 0 ? "auto" : "metadata"}
                    aria-label={`${title} video ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            }
            return (
              <button
                type="button"
                key={`${src}-${i}`}
                onClick={() => {
                  if (Date.now() - lastSwipe.current < 300) return;
                  setLightboxIndex(i);
                  setOpen(true);
                }}
                className="shrink-0 w-full h-full cursor-zoom-in outline-none focus:outline-none"
                aria-label={`Open ${title} image ${i + 1}`}
              >
                <img
                  src={src}
                  alt={`${title} image ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  draggable={false}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => go(-1)}
              disabled={!canPrev}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 p-2 text-white/90 hover:text-white transition disabled:opacity-30 disabled:hover:text-white/90 outline-none focus:outline-none"
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => go(1)}
              disabled={!canNext}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 p-2 text-white/90 hover:text-white transition disabled:opacity-30 disabled:hover:text-white/90 outline-none focus:outline-none"
            >
              <Chevron direction="right" />
            </button>
          </>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 text-center font-mono text-base sm:text-lg font-bold tracking-widest text-white">
          {index + 1}/{images.length}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image viewer`}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 z-20 p-2 text-white/90 hover:text-white transition outline-none focus:outline-none"
          >
            <CloseIcon />
          </button>

          <div className="absolute inset-0 overflow-hidden">
            <div className="flex h-full w-full" style={trackStyle(lightboxIndex)}>
              {images.map((src, i) => (
                <div
                  key={`${src}-${i}`}
                  className="shrink-0 w-full h-full flex items-center justify-center p-4 sm:p-10"
                  onClick={(event) => event.stopPropagation()}
                >
                  {isVideo(src) ? (
                    <video
                      src={src}
                      controls
                      autoPlay
                      loop
                      playsInline
                      aria-label={`${title} video ${i + 1}`}
                      className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
                    />
                  ) : (
                    <img
                      src={src}
                      alt={`${title} image ${i + 1}`}
                      draggable={false}
                      className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(event) => {
                  event.stopPropagation();
                  goLightbox(-1);
                }}
                disabled={!canPrevLightbox}
                className="absolute left-4 top-1/2 z-20 -translate-y-1/2 p-2 text-white/90 hover:text-white transition disabled:opacity-30 disabled:hover:text-white/90 outline-none focus:outline-none"
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(event) => {
                  event.stopPropagation();
                  goLightbox(1);
                }}
                disabled={!canNextLightbox}
                className="absolute right-4 top-1/2 z-20 -translate-y-1/2 p-2 text-white/90 hover:text-white transition disabled:opacity-30 disabled:hover:text-white/90 outline-none focus:outline-none"
              >
                <Chevron direction="right" />
              </button>
            </>
          )}

          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 text-center font-mono text-base sm:text-lg font-bold tracking-widest text-white">
            {lightboxIndex + 1}/{images.length}
          </div>
        </div>
      )}
    </>
  );
}
