import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Stethoscope,
  Clock,
  Award,
  HeartPulse,
  MapPin,
} from "lucide-react";
import { PRODUCTS, SITE_DATA } from "@/data";
import type { ProductTag } from "@/types";
import ProductCard from "@/components/ProductCard";
import {
  CategoryBrowser,
  NewsletterSection,
} from "@/components/HomeSections";

function ProductShelf({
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
    <section className={`${bgClass} py-12 sm:py-16`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h2>
          <Link
            href={`/products?tag=${tag}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50/70 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
            

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
                Your Trusted{" "}
                <span className="text-sky-600">Medical Store</span> &amp;{" "}
                <span className="text-emerald-600">Online Pharmacy</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Shop 100% genuine prescription medicines, OTC remedies, Ayurvedic
                wellness, baby care, and diagnostic health devices at{" "}
                <strong>Chauhan Medical Store</strong>.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-sky-600/20 transition hover:bg-sky-700"
                >
                  Shop All Medicines
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-7 py-3.5 text-sm font-bold text-emerald-700 shadow-sm transition hover:bg-emerald-50"
                >
                  Visit Our Store
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { icon: ShieldCheck, text: "100% Genuine Stock" },
                  { icon: Truck, text: "Fast Kasia Delivery" },
                  { icon: Clock, text: "Open 8 AM – 10 PM" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-xl">
                <img
                  src="/images/hero-banner.jpg"
                  alt="Chauhan Medical Store Pharmacy Counter"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-white/95 p-3.5 shadow-lg backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/logo.jpg"
                      alt="Chauhan Medical Store"
                      className="h-10 w-10 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-extrabold text-slate-900">
                        {SITE_DATA.store.name}
                      </p>
                      <p className="text-xs font-semibold text-emerald-700">
                        Licensed Pharmacy • Kushinagar, UP
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/services"
                    className="hidden rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white sm:inline-block"
                  >
                    Our Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Categories (22 categories) */}
      <CategoryBrowser />

      {/* 3. Health & Wellness Section */}
      <section className="bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-r from-sky-900 via-sky-800 to-emerald-800 text-white shadow-xl">
            <div className="grid items-center lg:grid-cols-12">
              <div className="p-8 sm:p-12 lg:col-span-6">
                <h2 className="text-2xl font-extrabold sm:text-4xl">
                  Complete Family Wellness &amp; Preventive Care
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-sky-100 sm:text-base">
                  Explore immunity boosters, daily multivitamins, diabetic nutrition,
                  blood pressure monitors, and Ayurvedic tonics curated for families
                  in Paremnagar, Kasia, and across Kushinagar.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-600"
                  >
                    Explore Healthcare Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/products?category=vitamins-supplements"
                    className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/25"
                  >
                    Shop Wellness
                  </Link>
                </div>
              </div>
              <div className="h-full lg:col-span-6">
                <img
                  src="/images/store-banner.jpg"
                  alt="Health and Wellness Essentials"
                  className="h-full min-h-[260px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Featured Products */}
      <ProductShelf
        title="Featured Products"
        tag="featured"
        bgClass="bg-white"
      />

      {/* 8. Trending Products */}
      <ProductShelf
        title="Trending Products"
        tag="trending"
        bgClass="bg-white"
      />

      {/* 10. Seasonal Healthcare Products */}
      <ProductShelf
        title="Seasonal Healthcare Products"
        tag="seasonal"
        bgClass="bg-emerald-50/40"
      />

      {/* 11. Why Choose Us */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Why Choose Chauhan Medical Store?
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "100% Authentic Medicines",
                desc: "Every medicine is sourced from authorized distributors with verified batch & expiry.",
              },
              {
                icon: Stethoscope,
                title: "Pharmacist Support",
                desc: "Helpful dosage guidance and clear instructions for every prescription.",
              },
              {
                icon: HeartPulse,
                title: "Cold-Chain Storage",
                desc: "Temperature-controlled refrigeration for insulin, drops, and sensitive formulations.",
              },
              {
                icon: Award,
                title: "Trusted in Kushinagar",
                desc: "Serving Paremnagar, Kasia, and nearby communities with fair pricing.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-sky-50/30 p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Health Articles and Blogs */}
      <section className="bg-sky-50/40 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Health Articles &amp; Blogs
            </h2>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
            >
              Read All Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {SITE_DATA.blogs.map((blog) => (
              <article
                key={blog.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-sky-700">
                    <span>{blog.category}</span>
                    <span className="text-slate-400">{blog.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900">
                    {blog.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {blog.excerpt}
                  </p>
                  <Link
                    href="/blogs"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    Read Full Article <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 16. Newsletter Subscription */}
      <NewsletterSection />
    </main>
  );
}
