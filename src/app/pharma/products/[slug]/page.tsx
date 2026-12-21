import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data";
import ProductDetailClient from "@/components/ProductDetailClient";
import JsonLd from "@/components/shared/JsonLd";
import { SITE_URL, buildMetadata, canonicalUrl } from "@/lib/seo";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return buildMetadata({
      title: "Product Not Found",
      description: "The requested pharmacy product could not be found.",
      path: `/pharma/products/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${product.name} (${product.packSize}) - ${product.brand}`,
    description: `${product.description} Available at Chauhan Pharma, Paremnagar, Kasia, Kushinagar.`,
    path: `/pharma/products/${product.slug}`,
    image: product.images[0],
    keywords: [
      product.name,
      product.brand,
      product.categoryName,
      "Chauhan Pharma",
      "Kushinagar Medical Store",
    ],
  });
}

export default async function PharmaProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const productSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    category: product.categoryName,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    image: product.images.map((img) =>
      img.startsWith("http") ? img : `${SITE_URL}${img}`
    ),
    offers: {
      "@type": "Offer",
      url: canonicalUrl(`/pharma/products/${product.slug}`),
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Chauhan Pharma",
      },
    },
  };

  const breadcrumbSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: canonicalUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Chauhan Pharma",
        item: canonicalUrl("/pharma"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Products",
        item: canonicalUrl("/pharma/products"),
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: canonicalUrl(`/pharma/products/${product.slug}`),
      },
    ],
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ProductDetailClient product={product} />
    </>
  );
}
