import type { Metadata } from "next";
import { UNIFIED_GALLERY } from "@/data/tentHouseData";
import { buildMetadata } from "@/lib/seo";
import ImageWithSkeleton from "@/components/shared/ImageWithSkeleton";

export const metadata: Metadata = buildMetadata({
  title: "Tent House Photo Gallery - Chauhan Tent House",
  description:
    "View real setups of wedding mandaps, German hangers, royal entry passages, gadda lounges, catering counters, and lighting by Chauhan Tent House.",
  path: "/tent-house/gallery",
  image: "/images/tent-stage-mandap.webp",
});

export default function TentGalleryPage() {
  const photos = UNIFIED_GALLERY.filter(
    (g) => g.division === "Chauhan Tent House"
  );

  return (
    <div className="bg-[#fffbeb] py-8 text-[#451a03] sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Chauhan Tent House Photo Gallery
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Real-style setups of our wedding mandaps, German hangers, catering
            counters, and lighting arrangements.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="overflow-hidden rounded-lg border border-amber-200/80 bg-white"
            >
              <ImageWithSkeleton
                src={photo.image}
                alt={photo.title}
                wrapperClassName="relative aspect-[4/3] w-full overflow-hidden"
                skeletonClassName="bg-amber-100/80"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="p-4">
                <span className="text-[11px] font-bold uppercase text-[#7f1d1d]">
                  {photo.category}
                </span>
                <h2 className="mt-0.5 text-sm font-bold text-[#451a03]">
                  {photo.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
