import React from "react";

type ImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number | string;
  height?: number | string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  draggable?: boolean;
  onClick?: React.MouseEventHandler<HTMLImageElement>;
};

export default function Image({ src, alt, fill, width, height, priority, className, style, draggable, onClick }: ImageProps) {
  const fillStyle: React.CSSProperties = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: style?.objectFit ?? "cover" }
    : {};
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      draggable={draggable}
      onClick={onClick}
      className={className}
      style={{ ...fillStyle, ...style }}
    />
  );
}
