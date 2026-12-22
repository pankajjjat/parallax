import { srcSet } from '../content/index.js'

export default function Photo({
  src,
  alt,
  widths = [600, 1200],
  sizes = '100vw',
  className = '',
  loading = 'lazy',
  priority = false,
  width,
  height,
  ...rest
}) {
  return (
    <img
      src={src}
      srcSet={srcSet(src, widths)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : loading}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      {...rest}
    />
  )
}
