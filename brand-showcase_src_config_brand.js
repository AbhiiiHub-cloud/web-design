export const BRAND = {
  displayName: "$TANC€",
  plainName: "STANCE",
  domain: "stance.in",
  tagline: "CLINICAL NUTRITION & PERFORMANCE ARCHITECTURE FOR MEN",
  announcement: "FREE EXPRESS SHIPPING ON ORDERS ABOVE ₹1,499 • 15% OFF 30-DAY REFILLS",
  currency: "₹",
  freeShippingThreshold: 1499,
  palette: {
    background: "#F7F7F5",
    dark: "#111111",
    text: "#111111",
    secondary: "#6E7175",
    border: "#DCDCD8",
    accent: "#D94E1F",
  },
  navigation: [
    { label: "SHOP ALL", category: "ALL" },
    { label: "FOUNDATION", category: "FOUNDATION" },
    { label: "FOCUS & DRIVE", category: "FOCUS & DRIVE" },
    { label: "PERFORMANCE", category: "PERFORMANCE" },
    { label: "SLEEP & GUT", category: "SLEEP & GUT" },
  ],
  hero: {
    eyebrow: "FORMULATION SERIES 01 // MEN'S PHYSIOLOGY",
    headline: "CLINICAL GRADE. ZERO COMPROMISE.",
    subheadline:
      "Bioavailable clinical dosages for cellular energy, cognitive drive, deep recovery, and metabolic resilience. Zero proprietary blends. Third-party lab verified.",
    primaryCta: "SHOP FORMULATIONS",
    secondaryCta: "BUILD YOUR STACK",
  },
  pillars: [
    {
      code: "01",
      title: "CLINICAL DOSAGES",
      description:
        "Every active ingredient is dosed at peer-reviewed human trial levels—never hidden behind proprietary blends.",
    },
    {
      code: "02",
      title: "CHELATED BIOAVAILABILITY",
      description:
        "Formulated with Albion® chelated minerals, methylated B-vitamins, and bio-enhancers for maximum cellular uptake.",
    },
    {
      code: "03",
      title: "BATCH LAB VERIFIED",
      description:
        "Every batch is FSSAI compliant, GMP manufactured, and independently screened for heavy metals and purity.",
    },
  ],
  manifesto: {
    eyebrow: "THE STANCE STANDARD",
    headline: "BUILT FOR YOUR<br />BASELINE.",
    description:
      "Better daily inputs start with better information. We bring together purposeful ingredients, transparent amounts, and considered routines—so you can make a more informed choice about what goes into your day.",
  },
  reassurance:
    "Food supplements are not a substitute for a varied, balanced diet and healthy lifestyle. Review ingredients and consult a qualified healthcare professional if you have a medical condition or take medication.",
};

export const brand = {
  ...BRAND,
  name: BRAND.displayName,
  legalName: BRAND.plainName,
  slug: "stance",
  title: `${BRAND.displayName} — ${BRAND.tagline}`,
  description:
    "Evidence-led daily supplements and nutrition essentials, built around men's biology.",
  locale: "en-IN",
  science: {
    eyebrow: "THE SCIENCE & BIOAVAILABILITY",
    heading: "THE SCIENCE & BIOAVAILABILITY",
    pillars: BRAND.pillars.map((pillar) => ({
      number: pillar.code,
      title: pillar.title,
      body: pillar.description,
    })),
  },
};