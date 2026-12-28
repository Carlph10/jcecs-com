import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { shareMeta, siteDescription } from "@/lib/site";

import appCss from "../styles.css?url";

const defaultTitle = "JC Enterprises – Seattle's Premier Home Builder & Remodeler Since 1984";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
  name: "JC Enterprises Construction Services",
  alternateName: "Sound Land Development dba JC Enterprises Construction",
  url: "https://www.jcecs.com/",
  telephone: "+1-425-643-7986",
  faxNumber: "+1-425-562-6904",
  email: "jcestimates@jcecs.com",
  image: "https://www.jcecs.com/images/logo.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1489 130th Ave NE #2398",
    addressLocality: "Bellevue",
    addressRegion: "WA",
    postalCode: "98005",
    addressCountry: "US",
  },
  areaServed: ["Bellevue", "Hunts Point", "Medina", "Kirkland", "Snoqualmie Valley", "Seattle"],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    identifier: "JCENTEC875JQ",
    recognizedBy: {
      "@type": "GovernmentOrganization",
      name: "Washington State Department of Labor & Industries",
    },
  },
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: defaultTitle },
      {
        name: "description",
        content: siteDescription,
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#141311" },
      { property: "og:site_name", content: "JC Enterprises" },
      ...shareMeta("/"),
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/jc-icon-white-16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/jc-icon-white-32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/jc-icon-white-48.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/jc-icon-white-512.png" },
      { rel: "icon", type: "image/x-icon", sizes: "16x16 32x32 48x48", href: "/favicon.ico?v=white-jc-1" },
      { rel: "icon", type: "image/svg+xml", sizes: "any", href: "/favicon-white.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Outfit:wght@300;400;500;600&display=swap" },
      { rel: "manifest", href: "/__grok/manifest.webmanifest?v=white-jc-1" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/jc-icon-white-180.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
