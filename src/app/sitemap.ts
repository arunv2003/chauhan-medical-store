import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data";
import {
  TENT_SERVICES,
  UNIFIED_GALLERY,
  GROUP_CONTACT,
} from "@/data/tentHouseData";
import { SITE_URL, canonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/gallery", changeFrequency: "weekly", priority: 0.8 },
    { path: "/services", changeFrequency: "monthly", priority: 0.8 },
    { path: "/brands", changeFrequency: "monthly", priority: 0.7 },
    { path: "/offers", changeFrequency: "weekly", priority: 0.7 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/pharma", changeFrequency: "weekly", priority: 0.9 },
    { path: "/pharma/products", changeFrequency: "daily", priority: 0.9 },
    { path: "/pharma/categories", changeFrequency: "weekly", priority: 0.8 },
    { path: "/pharma/brands", changeFrequency: "monthly", priority: 0.7 },
    { path: "/pharma/services", changeFrequency: "monthly", priority: 0.8 },
    { path: "/pharma/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/pharma/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/pharma/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/tent-house", changeFrequency: "weekly", priority: 0.9 },
    { path: "/tent-house/services", changeFrequency: "weekly", priority: 0.9 },
    {
      path: "/tent-house/wedding-decoration",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/tent-house/event-decoration",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/tent-house/tents-equipment",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { path: "/tent-house/gallery", changeFrequency: "weekly", priority: 0.8 },
    { path: "/tent-house/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/tent-house/reviews", changeFrequency: "monthly", priority: 0.7 },
    { path: "/tent-house/booking", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tent-house/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    { path: "/shipping-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/return-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/disclaimer", changeFrequency: "yearly", priority: 0.3 },
  ];

  const toImageUrl = (path: string) =>
    path.startsWith("http") ? path : `${SITE_URL}${path}`;

  const allGalleryImages = UNIFIED_GALLERY.map((g) => toImageUrl(g.image));
  const tentGalleryImages = UNIFIED_GALLERY.filter(
    (g) => g.division === "Chauhan Tent House"
  ).map((g) => toImageUrl(g.image));

  const routeImages: Record<string, string[]> = {
    "/": [
      toImageUrl("/images/chauhan-group-main-banner.webp"),
      toImageUrl("/images/chauhan-group-mobile-banner.webp"),
      toImageUrl(GROUP_CONTACT.ownerImage),
    ],
    "/about": [
      toImageUrl("/images/group-hero-banner.webp"),
      toImageUrl(GROUP_CONTACT.ownerImage),
    ],
    "/gallery": allGalleryImages,
    "/pharma": [
      toImageUrl("/images/hero-banner.webp"),
      toImageUrl("/images/pharma-hero-split.webp"),
    ],
    "/tent-house": [
      toImageUrl("/images/tent-hero-banner.webp"),
      toImageUrl("/images/tent-german-hanger.webp"),
      toImageUrl("/images/tent-stage-mandap.webp"),
    ],
    "/tent-house/gallery": tentGalleryImages,
  };

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: canonicalUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(routeImages[route.path] ? { images: routeImages[route.path] } : {}),
  }));

  const productEntries: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: canonicalUrl(`/pharma/products/${product.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
    images: product.images.map(toImageUrl),
  }));

  const tentServiceEntries: MetadataRoute.Sitemap = TENT_SERVICES.map(
    (service) => ({
      url: canonicalUrl(`/tent-house/services/${service.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [toImageUrl(service.image)],
    })
  );

  return [...staticEntries, ...productEntries, ...tentServiceEntries];
}
