import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrackingProviders from "@/components/TrackingProviders";
import { Suspense } from "react";

export const metadata = {
  title: "Outpro India | Premium Corporate Growth Partner",
  description:
    "Outpro India builds conversion-driven digital experiences for modern businesses. Explore services, case studies, and strategic growth solutions.",
  keywords: ["Outpro India", "corporate website", "digital growth", "lead generation agency"],
  openGraph: {
    title: "Outpro India",
    description: "Premium corporate digital presence for growth-focused businesses.",
    type: "website"
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          <TrackingProviders />
        </Suspense>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
