"use client";

import { useEffect, useRef, useState } from "react";

interface ImageWithSkeletonProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  skeletonClassName?: string;
}

export default function ImageWithSkeleton({
  wrapperClassName = "relative h-full w-full overflow-hidden",
  skeletonClassName = "bg-slate-200/80",
  className = "",
  alt = "",
  onLoad,
  onError,
  ...props
}: ImageWithSkeletonProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [props.src]);

  return (
    <span className={`block ${wrapperClassName}`}>
      {!loaded && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${skeletonClassName}`}
        />
      )}
      <img
        ref={imgRef}
        alt={alt}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
        className={`${className} transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        {...props}
      />
    </span>
  );
}
