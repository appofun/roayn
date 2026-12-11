import type { Metadata, Viewport } from "next";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/space-grotesk/latin-700.css";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const siteTitle = "ROAYN LLC | Android Apps, Software & Digital Products";
const siteDescription = "ROAYN LLC develops Android apps, software utilities, Galaxy Themes, watch faces, and digital assets. Explore our product portfolio and support.";

export const metadata: Metadata = {
  metadataBase: new URL("https://roayn.com"),
  title: { default: siteTitle, template: "%s | ROAYN LLC" },
  description: siteDescription,
  applicationName: "ROAYN LLC",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "ROAYN LLC",
    title: siteTitle,
    description: siteDescription,
    url: "https://roayn.com",
    images: [{ url: "/images/og-roayn.png", width: 1200, height: 630, alt: "ROAYN — Creating Digital Experiences That Inspire" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og-roayn.png"] },
  icons: { icon: "/icons/favicon.svg", apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#070B14",
  width: "device-width",
  initialScale: 1,
};

const organizationData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ROAYN LLC",
  alternateName: "ROAYN",
  legalName: "ROAYN LLC",
  url: "https://roayn.com",
  logo: "https://roayn.com/logos/roayn-mark.svg",
  telephone: "+15055866683",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1209 Mountain Road Pl NE",
    addressLocality: "Albuquerque",
    addressRegion: "NM",
    postalCode: "87110-7825",
    addressCountry: "US",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+15055866683",
      email: "support@roayn.com",
    },
    {
      "@type": "ContactPoint",
      contactType: "general inquiries",
      telephone: "+15055866683",
      email: "contact@roayn.com",
    },
  ],
  description: "ROAYN LLC creates original software, mobile applications, personalization products, and digital experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }} />
      </body>
    </html>
  );
}
