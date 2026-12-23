import Image, { type StaticImageData } from 'next/image';

type ThemedImageProps = {
  light: StaticImageData;
  dark: StaticImageData;
  alt: string;
  sizes: string;
  className: string;
};

/** Skrytá varianta má display: none a líné načítání, prohlížeč ji proto nestahuje. */
export function ThemedImage({ light, dark, alt, sizes, className }: ThemedImageProps) {
  return (
    <>
      <Image src={light} alt={alt} sizes={sizes} className={`dark:hidden ${className}`} />
      <Image src={dark} alt={alt} sizes={sizes} className={`hidden dark:block ${className}`} />
    </>
  );
}
