import { Image, type ImageProps } from '@mantine/core';
import type { Picture } from 'vite-imagetools';

export interface ResponsiveImageProps extends Omit<
  ImageProps,
  'src' | 'srcSet'
> {
  src: Picture;
  sizes: string;
  alt: string;
  priority?: boolean;
}

export function ResponsiveImage({
  src,
  sizes,
  alt,
  priority = false,
  ...rest
}: ResponsiveImageProps) {
  return (
    <Image
      src={src.img.src}
      srcSet={src.sources.webp}
      sizes={sizes}
      width={src.img.w}
      height={src.img.h}
      h="auto"
      alt={alt}
      loading={priority ? undefined : 'lazy'}
      decoding={priority ? undefined : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      {...rest}
    />
  );
}
