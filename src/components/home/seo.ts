import type { Metadata, Viewport } from "next";

/** <head> of the home page: title, description, social cards, canonical URL. */
export const homeMetadata: Metadata = {
  title: "Logistics & Delivery Company in India | Delivez",
  description: "Courier, instant delivery, bikes and trucks, warehousing and fulfilment from one logistics company. One account, live tracking, proof of delivery.",
  keywords: "logistics and delivery company in India, logistics company India, courier and logistics services, end-to-end logistics partner, delivery company India, logistics services India",
  robots: "index, follow, max-image-preview:large, max-snippet:-1",
  alternates: {
    canonical: "https://www.delivez.com/",
    languages: { "en-IN": "https://www.delivez.com/" },
  },
  openGraph: {
    type: "website",
    siteName: "Delivez",
    title: "Logistics & Delivery Company in India | Delivez",
    description: "Courier, instant delivery, bikes and trucks, warehousing and fulfilment from one logistics company. One account, live tracking, proof of delivery.",
    url: "https://www.delivez.com/",
    images: ["https://www.delivez.com/og/delivez-og.jpg"],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Logistics & Delivery Company in India | Delivez",
    description: "Courier, instant delivery, bikes and trucks, warehousing and fulfilment from one logistics company. One account, live tracking, proof of delivery.",
  },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
  },
};

export const homeViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFCC00",
};

/** Google Fonts used by the page (Barlow + Barlow Condensed). */
export const FONTS_HREF = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800;1,900&family=Barlow:wght@400;500;600;700&display=swap";

/** Structured data (schema.org) that search engines read. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.delivez.com/#organization",
      "name": "Delivez",
      "legalName": "Delivez India Private Limited",
      "url": "https://www.delivez.com/",
      "logo": "https://www.delivez.com/logo.svg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "615, 8th Main, HBR Layout",
        "addressLocality": "Bengaluru",
        "addressRegion": "Karnataka",
        "postalCode": "560043",
        "addressCountry": "IN"
      },
      "areaServed": "IN"
    },
    {
      "@type": "WebSite",
      "@id": "https://www.delivez.com/#website",
      "name": "Delivez",
      "url": "https://www.delivez.com/",
      "publisher": {
        "@id": "https://www.delivez.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.delivez.com/#webpage",
      "name": "Logistics & Delivery Company in India | Delivez",
      "description": "Courier, instant delivery, bikes and trucks, warehousing and fulfilment from one logistics company. One account, live tracking, proof of delivery.",
      "url": "https://www.delivez.com/",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.delivez.com/#website"
      },
      "about": {
        "@id": "https://www.delivez.com/#organization"
      },
      "keywords": "logistics and delivery company in India, logistics company Bangalore, courier and logistics services, end-to-end logistics partner, delivery company Bangalore, logistics services India"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which Delivez service should I use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Businesses start with Delivez Biz, personal parcels with Delivez One, minute deliveries with Delivez Now, bikes and trucks with Delivez Go, and home or office moves with Delivez Move."
          }
        },
        {
          "@type": "Question",
          "name": "Do you deliver across India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Delivez covers metros and tier 2 and 3 cities, with same-day and next-day options in major cities."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use one account for everything?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. One Delivez account works across all five services, with one wallet and one set of invoices."
          }
        }
      ]
    }
  ]
};
