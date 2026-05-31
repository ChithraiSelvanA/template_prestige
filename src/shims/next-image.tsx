import React from 'react';

export default function Image({ src, alt, width, height, fill, className, ...props }: any) {
  // Model a responsive Next.js fill or bounds
  const style = fill ? {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover' as const,
  } : {};

  return (
    <img
      src={src || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000"}
      alt={alt || "School image"}
      width={width}
      height={height}
      className={className}
      style={{ ...style, ...props.style }}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
}
