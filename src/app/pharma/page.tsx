import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Clock,
  Star,
  Award,
  HeartPulse,
  Stethoscope,
} from "lucide-react";
import { PRODUCTS, SITE_DATA } from "@/data";
import type { ProductTag } from "@/types";
import ProductCard from "@/components/ProductCard";
import { CategoryBrowser, OffersStrip } from "@/components/HomeSections";
import PharmaHeroSearch from "@/components/pharma/PharmaHeroSearch";

function PharmaShelf({
  title,
  tag,
  bgClass = "bg-white",
}: {
  title: string;
  tag: ProductTag;
  bgClass?: string;
}) {
  const items = PRODUCTS.filter((p) => p.tags.includes(tag)).slice(0, 4);

  return (
    <section className={`${bgClass} py-12`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h2>
          <Link
            href={`/pharma/products?tag=${tag}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PharmaHomePage() {
  return (
    <main>
      {/* Pharmacy Hero Banner & Medicine Search UI */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-emerald-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Genuine Medicines &amp;{" "}
                <span className="text-sky-600">Healthcare Essentials</span>
              </h1>
              <p className="mt-4 text-base text-slate-600">
                Search prescription medicines, OTC remedies, vitamins, Ayurvedic
                products, baby care, and diagnostic devices at Chauhan Pharma.
              </p>

              <PharmaHeroSearch />

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  { icon: ShieldCheck, text: "100% Genuine Stock" },
                  { icon: Truck, text: "Fast Local Delivery" },
                  { icon: Clock, text: "Open 8 AM – 10 PM" },
                ].map(({ icon: Icon, text }) => (
                  <span
                    key={text}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700"
                  >
                    <Icon className="h-4 w-4 text-emerald-600" />
                    {text}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <img
                src="/images/hero-banner.jpg"
                alt="Chauhan Pharma Store"
                className="aspect-[16/10] w-full rounded-3xl border border-sky-100 object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Categories */}
      <CategoryBrowser />

      {/* Popular Medicines */}
      <PharmaShelf title="Popular Medicines" tag="popular" bgClass="bg-white" />

      {/* Healthcare Products */}
      <PharmaShelf
        title="Healthcare Products & Devices"
        tag="healthcare"
        bgClass="bg-sky-50/40"
      />

      {/* Featured Products */}
      <PharmaShelf title="Featured Products" tag="featured" bgClass="bg-white" />

      {/* Best Sellers */}
      <PharmaShelf
        title="Best Sellers"
        tag="bestseller"
        bgClass="bg-emerald-50/40"
      />

      {/* Special Offers */}
      <OffersStrip />

      {/* Featured Brands */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Featured Pharma Brands
            </h2>
            <Link
              href="/pharma/brands"
              className="inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:underline"
            >
              All Brands <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {SITE_DATA.brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/pharma/products?brand=${encodeURIComponent(brand.name)}`}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50/60 p-4 text-center transition hover:border-sky-300 hover:bg-white hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-xs font-extrabold text-sky-800">
                  {brand.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="mt-2 text-xs font-bold text-slate-900">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Chauhan Pharma */}
      <section className="bg-sky-50/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Why Choose Chauhan Pharma?
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "100% Authentic Medicines",
                desc: "Verified batch numbers and expiry checks on every strip.",
              },
              {
                icon: Stethoscope,
                title: "Trained Pharmacy Guidance",
                desc: "Clear dosage instructions and safe medicine storage tips.",
              },
              {
                icon: HeartPulse,
                title: "Cold-Chain Refrigeration",
                desc: "Temperature-controlled storage for insulin & sensitive drops.",
              },
              {
                icon: Award,
                title: "Trusted in Kushinagar",
                desc: "Serving Paremnagar & Kasia with fair, transparent pricing.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm"
              >
                <Icon className="h-7 w-7 text-sky-600" />
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Customer Testimonials
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_DATA.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <p className="mt-4 text-xs font-bold text-slate-900">
                  {rev.author}
                </p>
                <p className="text-[11px] text-emerald-700">{rev.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Tips and Articles */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Health Tips &amp; Articles
            </h2>
            <Link
              href="/pharma/blogs"
              className="inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:underline"
            >
              Read All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {SITE_DATA.blogs.map((blog) => (
              <Link
                key={blog.id}
                href="/pharma/blogs"
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <span className="text-xs font-bold text-sky-700">
                    {blog.category}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900">
                    {blog.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600">{blog.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
