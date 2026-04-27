import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

export const metadata = {
  metadataBase: new URL("https://dgairsouthwest.com.au"),
  title: {
    default: "DG Air Southwest | Air Conditioning Bunbury WA 6230",
    template: "%s | DG Air Southwest",
  },
  description:
    "DG Air Southwest — Bunbury's trusted family-run air conditioning specialists. AC installation, repairs, maintenance & ducted systems across Bunbury, Margaret River, Collie & South West WA. 50+ five-star Google reviews. Call +61407719208.",
  keywords: [
    "air conditioning Bunbury",
    "AC installation Bunbury WA",
    "air conditioning repair Bunbury",
    "AC maintenance South West WA",
    "ducted air conditioning Bunbury",
    "split system installation Bunbury",
    "AirTouch 5 installation Bunbury",
    "HVAC Bunbury WA 6230",
    "air conditioning Margaret River",
    "AC service Collie WA",
    "air conditioning Manjimup",
    "AC installation Eaton",
    "air conditioning Dalyellup",
    "AC repair Australind",
    "ducted system installation South West",
    "air conditioning Donnybrook",
    "DG Air Southwest",
    "air conditioning company Bunbury",
    "best AC installer Bunbury",
    "local air conditioning Bunbury",
  ],
  authors: [{ name: "DG Air Southwest" }],
  creator: "DG Air Southwest",
  publisher: "DG Air Southwest",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://dgairsouthwest.com.au",
    siteName: "DG Air Southwest",
    title: "DG Air Southwest | Air Conditioning Bunbury WA 6230",
    description:
      "Bunbury's trusted family-run air conditioning specialists. Installation, repairs, maintenance & ducted systems across the South West. Call +61407719208.",
    images: [
      {
        url: "/images/meet-the-team.webp",
        width: 1200,
        height: 630,
        alt: "DG Air Southwest — Dylan and Josh, your local AC experts in Bunbury WA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DG Air Southwest | Air Conditioning Bunbury WA",
    description:
      "Local, family-run AC specialists in Bunbury & South West WA. Installation, repairs, maintenance. Call +61407719208.",
    images: ["/images/meet-the-team.webp"],
  },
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
  alternates: {
    canonical: "https://dgairsouthwest.com.au",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
  verification: {
    // Add your Google Search Console verification code here
    // google: "your-verification-code",
  },
  category: "HVAC Services",
};

// JSON-LD Structured Data for Local Business SEO
function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: "DG Air Southwest",
    alternateName: "DG Air South West",
    description:
      "Family-run air conditioning installation, repair, and maintenance service in Bunbury and the South West of Western Australia.",
    url: "https://dgairsouthwest.com.au",
    telephone: "+61407719208",
    email: "dgairsw@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "69 Spencer Street",
      addressLocality: "Bunbury",
      addressRegion: "WA",
      postalCode: "6230",
      addressCountry: "AU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -33.3401,
      longitude: 115.6514,
    },
    areaServed: [
      { "@type": "City", name: "Bunbury", addressRegion: "WA" },
      { "@type": "City", name: "Margaret River", addressRegion: "WA" },
      { "@type": "City", name: "Collie", addressRegion: "WA" },
      { "@type": "City", name: "Manjimup", addressRegion: "WA" },
      { "@type": "City", name: "Eaton", addressRegion: "WA" },
      { "@type": "City", name: "Australind", addressRegion: "WA" },
      { "@type": "City", name: "Dalyellup", addressRegion: "WA" },
      { "@type": "City", name: "Pemberton", addressRegion: "WA" },
      { "@type": "City", name: "Nannup", addressRegion: "WA" },
      { "@type": "City", name: "Donnybrook", addressRegion: "WA" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "16:00",
      },
    ],
    priceRange: "$$",
    image: "https://dgairsouthwest.com.au/images/meet-the-team.webp",
    logo: "https://dgairsouthwest.com.au/images/logo-text.png",
    sameAs: [
      "https://www.instagram.com/dgairsouthwest/",
      "https://www.facebook.com/profile.php?id=100092355480230",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "50",
      bestRating: "5",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Air Conditioning Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AC Installation",
            description: "Split system, multi-split, and ducted air conditioning installation for residential and commercial properties.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AC Repair",
            description: "Same-day air conditioning repair for all brands and system types.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AC Maintenance & Servicing",
            description: "Regular air conditioning servicing including filter cleaning, coil cleaning, and performance checks.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ducted Systems",
            description: "Complete ducted air conditioning design, supply, and installation with zone control.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AirTouch 5",
            description: "AirTouch 5 smart zone control installation for ducted air conditioning systems.",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <LocalBusinessSchema />
      </head>
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
