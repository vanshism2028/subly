import Image from "next/image";
import { getCoverImageUrl } from "@/lib/constants";

type ListingCoverProps = {
  src: string | null | undefined;
  alt: string;
  index?: number;
  className?: string;
  priority?: boolean;
};

export function ListingCover({
  src,
  alt,
  index = 0,
  className = "h-44 w-full object-cover",
  priority = false,
}: ListingCoverProps) {
  return (
    <Image
      src={getCoverImageUrl(src, index)}
      alt={alt}
      width={800}
      height={450}
      priority={priority}
      className={className}
    />
  );
}
