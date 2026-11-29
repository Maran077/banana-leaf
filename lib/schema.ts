import { site } from "../src/data/site";

/** JSON-LD: Restaurant — address, geo, telephone, aggregateRating only.
 *  No invented priceRange or openingHours (closing time lives in text only).
 *  Image only lists real files in /public/images, sameAs omitted (no links). */
export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    servesCuisine: ["South Indian", "Biryani", "Non-vegetarian"],
    address: {
      "@type": "PostalAddress",
      streetAddress: `2, Karur Bypass Rd, Annamalai Nagar, Taj Mahal complex ${site.address.floorNote}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    telephone: "+91-431-422-0198",
    email: site.email,
    hasMap: site.mapsLink,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(site.rating),
      reviewCount: String(site.reviewCount),
    },
    image: ["/images/hero.jpg", "/images/interior.jpg", "/images/exterior.jpg"],
    acceptsReservations: "True",
  };
}

/** JSON-LD: FAQPage — only from sourced facts. */
export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where is Banana Leaf Highland Restaurant?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "2, Karur Bypass Rd, Annamalai Nagar, Tiruchirappalli, Tamil Nadu 620018 — Floor 0, Taj Mahal complex. Plus code RMHP+V9.",
        },
      },
      {
        "@type": "Question",
        name: "What are the opening hours?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "At scrape time Google showed Open · Closes 11 PM. Call 0431 422 0198 to confirm today's hours.",
        },
      },
      {
        "@type": "Question",
        name: "How do I book a table?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use the Swiggy Dineout booking link or call 0431 422 0198.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Google rating?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "3.9 from 3,207 Google Maps reviews.",
        },
      },
    ],
  };
}

/** JSON-LD: BreadcrumbList. */
export function breadcrumbSchema(base: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
      { "@type": "ListItem", position: 2, name: "Dishes guests mention", item: `${base}/#dishes` },
      { "@type": "ListItem", position: 3, name: "Reviews", item: `${base}/#reviews` },
      { "@type": "ListItem", position: 4, name: "Hours & Location", item: `${base}/#visit` },
    ],
  };
}
