// All page text that Google also reads lives here.
// The build uses this same data for the business details and FAQ that Google reads,
// so editing it here keeps the page and Google's data in step.

// Paste the client's Google reviews link here (from their Google Business Profile).
// While it is empty, the reviews section and its menu link stay hidden.
export const GOOGLE_REVIEWS_URL = "";

// Links to the business's other profiles (Google Business Profile, Facebook, Golden Pages...).
// Google uses these to connect the website to those profiles.
export const PROFILE_LINKS: string[] = [];

export const SITE_URL = "https://x91plumbing.ie/";
export const PHONE_DISPLAY = "+353 87 426 0555";
export const PHONE_LINK = "+353874260555";

export const SERVICES = [
  {
    title: "Burst pipe repairs",
    description:
      "We shut off the water, stop the damage and repair or replace the burst section, day or night, anywhere in Waterford.",
  },
  {
    title: "24/7 emergency call-outs",
    description:
      "Nights, weekends and bank holidays included. Call and we aim to be with you within 60 minutes.",
  },
  {
    title: "Leak detection and fixes",
    description:
      "From dripping taps to hidden leaks under floors and behind walls, we find the source and fix it properly.",
  },
  {
    title: "Boiler and hot water faults",
    description:
      "No heating or hot water? We diagnose the fault and get things running again, including immersions, cylinders and pumps.",
  },
  {
    title: "Blocked drains and toilets",
    description:
      "Fast clearing of blocked sinks, toilets, showers and outside drains before they overflow.",
  },
  {
    title: "Toilet replacements and repairs",
    description:
      "Running cisterns, leaking seals, broken flush mechanisms or a full toilet replacement, done cleanly.",
  },
  {
    title: "Bathroom and kitchen plumbing",
    description:
      "Sinks, showers, taps, dishwashers and washing machines fitted, moved or replaced, including bathroom upgrades.",
  },
  {
    title: "General plumbing maintenance",
    description:
      "Planned repairs and servicing for homes, landlords and businesses across Waterford to prevent emergencies.",
  },
];

// Hourly rates shown near the top of the page and in the FAQ answer.
export const PRICES = {
  emergency: "€120",
  planned: "€60",
};

export const TRUST_POINTS = [
  "Rapid response",
  "Upfront pricing",
  "Emergency call-out specialist",
];

export const AREAS = [
  "Waterford City",
  "Tramore",
  "Dungarvan",
  "Dunmore East",
  "Ferrybank",
  "Passage East",
  "Portlaw",
  "Kilmacthomas",
  "Mullinavat",
];

export const FAQS = [
  {
    question: "How fast can you get to me in Waterford?",
    answer:
      "We aim to reach most Waterford locations within 60 minutes, depending on traffic and call volume.",
  },
  {
    question: "Do you offer 24/7 emergency plumbing call-outs?",
    answer:
      "Yes. We provide 24/7 emergency plumbing across Waterford and nearby towns, including nights and weekends.",
  },
  {
    question: "Do you handle general plumbing work too?",
    answer:
      "Yes. Alongside emergency call-outs, we take on general plumbing like toilet replacements, repairs, and maintenance.",
  },
  {
    question: "What emergency issues do you cover?",
    answer:
      "Burst pipes, leaks, blocked toilets and drains, boiler faults, and loss of hot water. If you have an issue that is not listed, please call us and we will do our best to help.",
  },
  {
    question: "How much will it cost?",
    answer:
      `Planned maintenance works cost ${PRICES.planned} per hour. Emergency call-outs cost ${PRICES.emergency} per hour. There may be additional costs for parts and materials. We will provide a quote before we start any work.`,
  },
];

// Business details for Google (schema.org). Built from the data above.
export function structuredData() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Plumber",
      "@id": `${SITE_URL}#business`,
      name: "X91 Plumbing",
      url: SITE_URL,
      logo: `${SITE_URL}logo.png`,
      image: `${SITE_URL}og-image.png`,
      telephone: PHONE_LINK,
      description:
        "24/7 emergency and general plumber in Waterford, Ireland. Burst pipes, leaks, blocked drains, boiler and hot water faults.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Waterford",
        addressRegion: "County Waterford",
        addressCountry: "IE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 52.2435,
        longitude: -7.2377,
      },
      areaServed: AREAS.map((name) => ({ "@type": "Place", name })),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      priceRange: `${PRICES.planned}–${PRICES.emergency} per hour`,
      currenciesAccepted: "EUR",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Plumbing services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
          },
        })),
      },
      slogan: "24/7 emergency plumbing call-outs in Waterford",
      ...(PROFILE_LINKS.length ? { sameAs: PROFILE_LINKS } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];
}
