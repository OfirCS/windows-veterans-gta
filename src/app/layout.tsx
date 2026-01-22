import type { Metadata, Viewport } from "next";
import { Oswald, Roboto } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://windowsveteransgta.com';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#c9a227',
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Windows Veterans GTA | Window & Door Replacement Toronto",
    template: "%s | Windows Veterans GTA",
  },
  description: "Professional window and door replacement services in Toronto & GTA. Vinyl windows, entry doors, patio doors. Licensed & insured installers serving Toronto, Vaughan, Brampton, Mississauga, and all GTA areas.",
  keywords: [
    "window replacement Toronto",
    "door installation GTA",
    "vinyl windows Toronto",
    "entry doors Mississauga",
    "patio doors Vaughan",
    "window installers Brampton",
    "replacement windows North York",
    "sliding doors Markham",
    "window company Scarborough",
    "energy efficient windows Ontario",
    "window contractors GTA",
    "front door replacement Toronto",
  ],
  authors: [{ name: "Windows Veterans GTA" }],
  creator: "Windows Veterans GTA",
  publisher: "Windows Veterans GTA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: baseUrl,
    siteName: "Windows Veterans GTA",
    title: "Windows Veterans GTA | Window & Door Replacement Toronto",
    description: "Professional window and door replacement services in Toronto & GTA. Vinyl windows, entry doors, patio doors. Licensed & insured installers.",
    images: [
      {
        url: `${baseUrl}/images/hero/commercial-windows-1.jpg`,
        width: 1200,
        height: 630,
        alt: "Windows Veterans GTA - Professional Window Installation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Windows Veterans GTA | Window & Door Replacement",
    description: "Professional window and door replacement in Toronto & GTA. Licensed & insured installers.",
    images: [`${baseUrl}/images/hero/commercial-windows-1.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here when you have them
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
  category: 'Home Improvement',
};

// LocalBusiness Schema
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${baseUrl}/#organization`,
  name: "Windows Veterans GTA",
  description: "Professional window and door replacement services in Toronto and the Greater Toronto Area. Specializing in vinyl windows, entry doors, patio doors, and French doors.",
  url: baseUrl,
  telephone: "(647) 555-9876",
  email: "info@windowsveteransgta.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.6532,
    longitude: -79.3832,
  },
  areaServed: [
    { "@type": "City", name: "Toronto" },
    { "@type": "City", name: "Vaughan" },
    { "@type": "City", name: "Brampton" },
    { "@type": "City", name: "Mississauga" },
    { "@type": "City", name: "Markham" },
    { "@type": "City", name: "Scarborough" },
    { "@type": "City", name: "North York" },
  ],
  serviceType: [
    "Window Replacement",
    "Window Installation",
    "Door Installation",
    "Entry Door Replacement",
    "Patio Door Installation",
    "Vinyl Window Installation",
  ],
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "16:00",
    },
  ],
  sameAs: [],
};

// Website Schema
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${baseUrl}/#website`,
  url: baseUrl,
  name: "Windows Veterans GTA",
  description: "Professional window and door replacement services in Toronto & GTA",
  publisher: {
    "@id": `${baseUrl}/#organization`,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${baseUrl}/locations/{search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

// Service Schema
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Window and Door Installation",
  provider: {
    "@id": `${baseUrl}/#organization`,
  },
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 43.6532,
      longitude: -79.3832,
    },
    geoRadius: "50000",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Window and Door Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Vinyl Window Replacement",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Entry Door Installation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Patio Door Installation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "French Door Installation",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="canonical" href={baseUrl} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="geo.region" content="CA-ON" />
        <meta name="geo.placename" content="Toronto" />
        <meta name="geo.position" content="43.6532;-79.3832" />
        <meta name="ICBM" content="43.6532, -79.3832" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema),
          }}
        />
      </head>
      <body className={`${oswald.variable} ${roboto.variable} font-body antialiased text-gray-900 bg-white`}>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
