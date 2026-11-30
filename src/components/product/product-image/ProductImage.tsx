import Image from "next/image";

interface Props {
  src?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  width: number;
  height: number;
}

export const ProductImage = ({
  src,
  alt,
  className,
  style,
  width,
  height,
}: Props) => {
  const imageSrc = !src
    ? "/imgs/placeholder.jpg"
    : src.startsWith("http") || src.startsWith("/")
      ? src
      : `/products/${src}`;

  return (
    <Image
      src={imageSrc}
      width={width}
      height={height}
      alt={alt}
      className={className}
      style={style}
    />
  );
};
