import { photos } from "@/data/clinic-images";

type Photo = (typeof photos)[keyof typeof photos];

type ClinicImageProps = {
  photo: Photo;
  alt: string;
  className?: string;
  sizes?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

export function ClinicImage({
  photo,
  alt,
  className,
  sizes = "(max-width: 700px) calc(100vw - 36px), 50vw",
  loading = "eager",
  fetchPriority = "auto",
}: ClinicImageProps) {
  return (
    <img
      className={className}
      src={photo.large}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  );
}
