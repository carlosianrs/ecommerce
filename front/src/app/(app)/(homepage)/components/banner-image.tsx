import Image from "next/image";

type BannerImageProps = {
  url: string;
}

export function BannerImage({ url }: BannerImageProps) {
  return (
    <div className="relative overflow-hidden rounded-md">
      <Image
        src={url}
        alt="Banner anúncio"
        fill
        sizes="30vw"
        className="object-cover"
      />
    </div>
  )
}