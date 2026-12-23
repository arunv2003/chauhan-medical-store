import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import GroupHeader from "@/components/shared/GroupHeader";
import GroupFooter from "@/components/shared/GroupFooter";
import JsonLd from "@/components/shared/JsonLd";
import { SITE_URL, buildMetadata } from "@/lib/seo";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildMetadata({
    title: "Chauhan Business Group | Chauhan Pharma & Chauhan Tent House",
    description:
      "Chauhan Business Group in Paremnagar, Kasia, Kushinagar unites Chauhan Pharma (genuine medicines & healthcare products) and Chauhan Tent House (wedding tents, mandap decor & event management).",
    path: "/",
    keywords: [
      "Chauhan Business Group",
      "Chauhan Pharma",
      "Chauhan Pharma Kasia",
      "Chauhan Pharma Sapaha",
      "Chauhan Pharma Paremnagar",
      "Chauhan Medical Store",
      "Chauhan Tent House",
      "Chauhan Tent House Kasia",
      "Chauhan Tent House Sapaha",
      "Chauhan Tent House Paremnagar",
      "Dipendra Chauhan",
      "Dipendar Chauhan",
      "Paremnagar Kasia Kushinagar",
      "Medical Store Kushinagar",
      "Wedding Tent House Kasia",
    ],
  }),
  title: {
    default: "Chauhan Business Group | Chauhan Pharma & Chauhan Tent House",
    template: "%s | Chauhan Business Group",
  },
  icons: {
    icon: [
      { url: `${SITE_URL}/favicon.ico`, sizes: "48x48", type: "image/x-icon" },
      { url: `${SITE_URL}/favicon.png`, sizes: "96x96", type: "image/png" },
      { url: `${SITE_URL}/favicon-192.png`, sizes: "192x192", type: "image/png" },
    ],
    shortcut: `${SITE_URL}/favicon.ico`,
    apple: [{ url: `${SITE_URL}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" }],
  },
  verification: {
    google: "ufzf_1FGhddaYF4Rvs7itpdJaFq18ppB2gyMrEb1W3Y",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen overflow-x-hidden bg-white font-sans text-slate-900 antialiased"
      >
        <StoreProvider>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Chauhan Business Group",
              url: `${SITE_URL}/`,
              logo: `${SITE_URL}/images/chauhan-navbar-footer-logo.webp`,
              founder: {
                "@type": "Person",
                name: GROUP_CONTACT.owner,
                alternateName: "Dipendar Chauhan",
                image: `${SITE_URL}${GROUP_CONTACT.ownerImage}`,
                sameAs: [GROUP_CONTACT.instagramUrl],
              },
              sameAs: [GROUP_CONTACT.instagramUrl],
              email: GROUP_CONTACT.email,
              telephone: GROUP_CONTACT.phone,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: GROUP_CONTACT.phone,
                contactType: "customer service",
                areaServed: "IN",
                availableLanguage: ["en", "hi"],
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Sapaha–Kasia Road, Prem Nagar (Narkatia Buzurg), Kasia Bazaar area",
                addressLocality: "Kasia, Kushinagar",
                addressRegion: "Uttar Pradesh",
                postalCode: "274402",
                addressCountry: "IN",
              },
            }}
          />
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Chauhan Business Group",
              url: `${SITE_URL}/`,
              potentialAction: {
                "@type": "SearchAction",
                target: `${SITE_URL}/pharma/products/?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }}
          />
          <div className="flex min-h-screen flex-col">
            <GroupHeader />
            <div className="flex-1">{children}</div>
            <GroupFooter />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
