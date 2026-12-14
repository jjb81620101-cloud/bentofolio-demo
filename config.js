/**
 * BentoFolio Kit — Shared Site Configuration
 * Edit the values below to customize any of the 3 templates in seconds,
 * OR open customizer.html in your browser to edit visually and export a single file.
 */
window.BENTOFOLIO_CONFIG = {
  profile: {
    name: "Alex Rivera",
    role: "Product Designer & Indie Builder",
    tagline: "Crafting crisp interfaces, micro-SaaS tools, and design systems for ambitious teams.",
    location: "San Francisco, CA",
    availability: "Available for Q2 projects",
    available: true,
    email: "hello@alexrivera.design",
    avatarInitials: "AR",
    avatarUrl: "", // Optional: paste an image URL or relative path like "./avatar.jpg"
    ctaPrimary: { label: "Book a 15-min call", url: "https://cal.com" },
    ctaSecondary: { label: "Download CV", url: "#resume" }
  },
  metrics: [
    { value: "7+", label: "Years Shipping" },
    { value: "34", label: "Products Launched" },
    { value: "$18k", label: "Indie MRR" }
  ],
  socials: [
    { name: "X / Twitter", handle: "@alexbuilds", url: "https://x.com", icon: "x" },
    { name: "GitHub", handle: "alexrivera", url: "https://github.com", icon: "github" },
    { name: "LinkedIn", handle: "in/alexrivera", url: "https://linkedin.com", icon: "linkedin" },
    { name: "Dribbble", handle: "alexrivera", url: "https://dribbble.com", icon: "dribbble" }
  ],
  stack: [
    "Figma", "TypeScript", "React", "Next.js", "Tailwind CSS", "SwiftUI", "PostgreSQL", "Stripe"
  ],
  projects: [
    {
      title: "Pulseboard",
      badge: "SaaS · $8.4k MRR",
      year: "2026",
      summary: "Real-time revenue and churn telemetry dashboard built for solo Stripe founders.",
      details: "Designed and engineered end-to-end in 6 weeks. Pulseboard connects to Stripe webhooks in one click and surfaces cohort retention, failed-payment recovery alerts, and clean daily Slack digests for 420+ paying founders.",
      tags: ["Product Design", "Next.js", "Stripe API"],
      url: "https://example.com/pulseboard",
      accent: "#6366f1"
    },
    {
      title: "Monotype UI",
      badge: "Design System",
      year: "2025",
      summary: "Accessible, token-driven component library used by 14,000+ developers.",
      details: "A zero-dependency CSS and Figma token architecture engineered for crisp contrast, keyboard-first navigation, and instant dark/light polarity switching without layout shift.",
      tags: ["Figma", "CSS Tokens", "Accessibility"],
      url: "https://example.com/monotype",
      accent: "#10b981"
    },
    {
      title: "Draftflow",
      badge: "AI Writing Tool",
      year: "2025",
      summary: "Distraction-free technical writing studio with inline version diffs.",
      details: "Created for engineering teams writing RFCs and changelogs. Reduced review turnaround by 48% across beta teams with structured inline comment threads and one-click Markdown export.",
      tags: ["UX Architecture", "TypeScript", "Local-First"],
      url: "https://example.com/draftflow",
      accent: "#f59e0b"
    },
    {
      title: "Wayfinder Studio",
      badge: "Brand & Web",
      year: "2024",
      summary: "Complete visual identity and high-converting marketing site for a climate-tech seed round.",
      details: "Helped Wayfinder close their $4.2M seed round with a clear narrative architecture, interactive carbon-savings calculator, and a 99/100 Lighthouse marketing site.",
      tags: ["Identity", "Webflow → Code", "Conversion"],
      url: "https://example.com/wayfinder",
      accent: "#ec4899"
    }
  ],
  experience: [
    { period: "2024 — Now", role: "Founder & Designer", company: "Independent Studio", note: "Building micro-SaaS products & advising seed-stage startups." },
    { period: "2021 — 2024", role: "Staff Product Designer", company: "Linearity Labs", note: "Led core canvas UX and design system across web & desktop." },
    { period: "2019 — 2021", role: "Senior UI Engineer", company: "Northstar Cloud", note: "Shipped developer analytics and billing experiences." }
  ],
  newsletter: {
    heading: "Weekly notes on craft & indie shipping",
    subtext: "Join 3,200+ designers and builders. One concise teardown every Sunday.",
    buttonText: "Subscribe",
    actionUrl: "" // Optional: paste your ConvertKit / Beehiiv / Substack form endpoint
  }
};
