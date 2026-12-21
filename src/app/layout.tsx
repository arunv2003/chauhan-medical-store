import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import GroupHeader from "@/components/shared/GroupHeader";
import GroupFooter from "@/components/shared/GroupFooter";

export const metadata: Metadata = {
  title: "Chauhan Business Group | Better Health... Bigger Celebrations...",
  description:
    "Chauhan Business Group unites Chauhan Pharma (genuine medicines & healthcare products) and Chauhan Tent House (royal wedding, tent & event management) in Kushinagar, Uttar Pradesh.",
  icons: {
    icon: "/images/chauhan-group-logo.jpg",
    apple: "/images/chauhan-group-logo.jpg",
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
