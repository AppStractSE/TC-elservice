"use client";
import Image, { ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

/**
 * Bild under hero: hämtas först när den närmar sig skärmen, så att den inte
 * konkurrerar med sidans viktigaste bild vid laddning.
 * Utan JavaScript visas samma bild via <noscript>.
 * Förälder måste vara position: relative (bilden använder `fill`).
 */
const LazyImage = ({ className, alt, ...props }: ImageProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <span
        ref={ref}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      />
      {visible ? (
        <Image
          {...props}
          alt={alt}
          className={twMerge(
            className,
            "motion-safe:animate-[fade-in_0.4s_ease-out]",
          )}
        />
      ) : (
        <noscript>
          <Image {...props} alt={alt} className={className} />
        </noscript>
      )}
    </>
  );
};

export default LazyImage;
