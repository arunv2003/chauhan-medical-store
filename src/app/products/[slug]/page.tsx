import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data";
import ProductDetailClient from "@/components/ProductDetailClient";
import { buildMetadata } from "@/lib/seo";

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
      description: "The requested product could not be found.",
      path: `/pharma/products/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${product.name} (${product.packSize}) - ${product.brand}`,
    description: `${product.description} Available at Chauhan Pharma, Paremnagar, Kasia, Kushinagar.`,
    path: `/pharma/products/${product.slug}`,
    image: product.images[0],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
