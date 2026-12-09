import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Chauhan Medical Store | Paremnagar, Kasia, Kushinagar",
  description:
    "Premium online pharmacy & medical store in Paremnagar, Kasia, Kushinagar, Uttar Pradesh. Shop genuine prescription medicines, OTC, Ayurvedic, baby care, vitamins, and health devices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased">
        <StoreProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
