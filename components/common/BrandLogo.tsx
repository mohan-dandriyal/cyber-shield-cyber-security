import Image from "next/image";

export default function BrandLogo({
  src,
  alt,
  eager = false,
}: {
  src: string;
  alt: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={300}
      height={80}
      loading={eager ? "eager" : undefined}
      sizes="(min-width: 1536px) 300px, (min-width: 1280px) 280px, (min-width: 768px) 240px, (min-width: 640px) 216px, 192px"
      className="h-auto w-48 max-w-full object-contain transition-[filter] duration-500 group-hover:drop-shadow-[0_0_12px_#ff000040] sm:w-[216px] md:w-60 xl:w-[270px] 2xl:w-[280px]"
    />
  );
}
