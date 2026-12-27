import { useEffect, useState } from "react";

type VideoImagesProps = {
  className?: string;
  imageClassName?: string;
  autoPlay?: boolean;
  intervalMs?: number;
  images: Array<{ src: string; srcSet?: string }>;
};

export function VideoImages({
  className = "mb-1 overflow-hidden border border-border w-full",
  imageClassName = "w-full h-auto object-cover",
  autoPlay = true,
  intervalMs = 1700,
  images,
}: VideoImagesProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay || images.length < 2) {
      return;
    }

    let currentIndex = 0;
    let timeout: number | undefined;
    let preloadImage: HTMLImageElement | undefined;
    let cancelled = false;

    const scheduleNextImage = () => {
      timeout = window.setTimeout(() => {
        const nextIndex = (currentIndex + 1) % images.length;
        const nextImage = images[nextIndex];
        preloadImage = new Image();
        preloadImage.decoding = "async";
        if (nextImage.srcSet) {
          preloadImage.srcset = nextImage.srcSet;
          preloadImage.sizes = "100vw";
        }
        preloadImage.src = nextImage.src;

        void preloadImage.decode().then(
          () => {
            if (cancelled) {
              return;
            }

            currentIndex = nextIndex;
            setActiveIndex(nextIndex);
            scheduleNextImage();
          },
          (error: unknown) => {
            if (cancelled) {
              return;
            }

            console.error(`Failed to load video frame: ${nextImage.src}`, error);
            currentIndex = nextIndex;
            scheduleNextImage();
          }
        );
      }, intervalMs);
    };

    scheduleNextImage();

    return () => {
      cancelled = true;
      if (timeout !== undefined) {
        window.clearTimeout(timeout);
      }
      if (preloadImage) {
        preloadImage.onload = null;
        preloadImage.onerror = null;
      }
    };
  }, [autoPlay, images, intervalMs]);

  if (images.length === 0) {
    return null;
  }

  const image = images[activeIndex];

  return (
    <div className={className}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.srcSet ? "100vw" : undefined}
        alt={`Video frame ${activeIndex + 1}`}
        className={imageClassName}
        loading="eager"
        fetchPriority={activeIndex === 0 ? "high" : "low"}
        decoding="async"
      />
    </div>
  );
}
