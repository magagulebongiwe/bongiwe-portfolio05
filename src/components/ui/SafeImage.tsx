"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function SafeImage(props: ImageProps) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"]>();
  if (failedSrc === props.src)
    return (
      <span role="img" aria-label={props.alt}>
        {props.alt}
      </span>
    );
  return <Image {...props} alt={props.alt} onError={() => setFailedSrc(props.src)} />;
}
