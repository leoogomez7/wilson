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
    if (!autoPlay) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, intervalMs);

    return () => window.clearInterval(interval);
  }, [autoPlay, images.length, intervalMs]);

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
