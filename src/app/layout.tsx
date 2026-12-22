import "./globals.css";
import { Poppins } from "next/font/google";
import { ReactNode } from "react";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import UnregisterSW from "@/components/common/UnregisterServiceWorker";
import { navMenus } from "@/data/navMenus";
const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: [
    "system-ui",
    "arial",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Oxygen",
    "Ubuntu",
    "Fira Sans",
    "Droid Sans",
  ],
});
const description =
  "Sabbir Bin Abbas is a full stack and mobile developer from Bangladesh. Builds apps and websites used by students and non-profits, including PreConnect for BRAC University.";
export const metadata: Metadata = {
  metadataBase: new URL("https://sabbirba.com"),
  title: "Sabbir Bin Abbas – Full Stack & Mobile Developer",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "https://sabbirba.com",
    siteName: "Sabbir Bin Abbas",
    title: "Sabbir Bin Abbas – Full Stack & Mobile Developer",
    description,
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  keywords: [
    "sabbir bin abbas",
    "sabbirba.com",
    "sabbirba.pages.dev",
    "sabbir",
    "sabbirba",
    "sabbir-bin-abbas",
    "sabbir b a",
    "lamppost.org.bd",
    "lamppost org bd",
    "full stack developer",
    "bangladeshi developer",
    "sabbirba github",
    "preconnect",
    "preconnect app",
    "preconnect.app",
    "Lamppost",
  ],
  authors: [{ name: "Sabbir Bin Abbas", url: "https://sabbirba.com" }],
  creator: "Sabbir Bin Abbas",
  other: { "google-adsense-account": "ca-pub-9764366494635767" },
};
const FloatingNavbar = dynamic(
  () => import("@/components/navbar/FloatingNavbar"),
);
const ScrollToTop = dynamic(() => import("@/components/common/ScrollToTop"));
const isDebug = process.env.NODE_ENV === "development";
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sabbir Bin Abbas",
  url: "https://sabbirba.com",
  image: "https://sabbirba.com/sabbir-bin-abbas.jpg",
  email: "mailto:mail@sabbirba.com",
  sameAs: [
    "https://github.com/sabbirba",
    "https://www.linkedin.com/in/sabbir-bin-abbas-9320a6196",
    "https://www.instagram.com/sabbir_bin_abbas",
    "https://www.youtube.com/@Sabbirba10",
  ],
  jobTitle: "Full Stack & Mobile Developer",
  knowsAbout: [
    "Software Engineering",
    "Full Stack Development",
    "Mobile App Development",
    "Next.js",
    "React",
    "Flutter",
    "TypeScript",
    "JavaScript",
    "Python",
    "Node.js",
    "Rust",
    "PHP",
    "WordPress",
    "Cloudflare Workers",
    "PostgreSQL",
    "Cloud Architecture",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Lamppost",
    url: "https://lamppost.org.bd",
  },
  affiliation: { "@type": "CollegeOrUniversity", name: "BRAC University" },
  memberOf: {
    "@type": "Organization",
    name: "BRACU Mongol-Tori",
    url: "https://bracu-mongoltori.com",
  },
  creator: [
    {
      "@type": "SoftwareApplication",
      name: "PreConnect",
      url: "https://preconnect.app",
      applicationCategory: "EducationalApplication",
      operatingSystem:
        "Web, Android, iOS, macOS, Chrome Extension, Firefox Add-on",
    },
    {
      "@type": "WebSite",
      name: "Lamppost",
      url: "https://lamppost.org.bd",
      description:
        "Government-registered non-profit, youth-led voluntary organization.",
    },
  ],
};

const RootLayout = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return (
    <html lang="en" className={poppins.className}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9764366494635767"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className={isDebug ? "debug-screens" : ""}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <UnregisterSW />
        <FloatingNavbar className="app_nav" navItems={navMenus} />
        <main>{children}</main>
        <ScrollToTop />
      </body>
    </html>
  );
};
export default RootLayout;
