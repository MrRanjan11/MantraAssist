export const siteConfig = {
  name: "MantraAssist",
  alternateName: "Mantra Assist",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mantraassist.com",
  canonicalUrl: "https://mantraassist.com/",
  title: "AI Receptionist for Healthcare Practices | MantraAssist",
  description:
    "MantraAssist is an AI receptionist for healthcare practices, automating calls, scheduling & billing 24/7 while syncing with your EHR.",
  ogImage: "/images/20.png",
  email: "contact@mantraassist.com",
  foundingDate: "2024",
  googleSiteVerification: "oeJmSJfTt_9r9Cb8L1fGiI5F0ZLsCc475Of-e6OldIw",
  socialSameAs: [
    "https://x.com/MantraAssist",
    "https://www.pinterest.com/mantraassist/",
    "https://www.instagram.com/mantraassist/",
    "https://www.youtube.com/@MantraAssist",
    "https://www.facebook.com/mantraassist/",
    "https://www.linkedin.com/company/mantraassist/",
  ],
} as const;

export const yoastGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://mantraassist.com/",
      url: "https://mantraassist.com/",
      name: siteConfig.title,
      isPartOf: { "@id": "https://mantraassist.com/#website" },
      primaryImageOfPage: { "@id": "https://mantraassist.com/#primaryimage" },
      image: { "@id": "https://mantraassist.com/#primaryimage" },
      thumbnailUrl: "https://mantraassist.com/images/20.png",
      datePublished: "2026-08-17T05:26:38+00:00",
      dateModified: "2026-11-23T05:46:56+00:00",
      description: siteConfig.description,
      breadcrumb: { "@id": "https://mantraassist.com/#breadcrumb" },
      inLanguage: "en-US",
      potentialAction: [
        {
          "@type": "ReadAction",
          target: ["https://mantraassist.com/"],
        },
      ],
    },
    {
      "@type": "ImageObject",
      inLanguage: "en-US",
      "@id": "https://mantraassist.com/#primaryimage",
      url: "https://mantraassist.com/images/20.png",
      contentUrl: "https://mantraassist.com/images/20.png",
      width: 225,
      height: 100,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://mantraassist.com/#breadcrumb",
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home" }],
    },
    {
      "@type": "WebSite",
      "@id": "https://mantraassist.com/#website",
      url: "https://mantraassist.com/",
      name: siteConfig.name,
      description: "",
      potentialAction: [
        {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://mantraassist.com/?s={search_term_string}",
          },
          "query-input": {
            "@type": "PropertyValueSpecification",
            valueRequired: true,
            valueName: "search_term_string",
          },
        },
      ],
      inLanguage: "en-US",
    },
  ],
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  alternateName: siteConfig.alternateName,
  url: "https://mantraassist.com/",
  logo: "https://mantraassist.com/images/logo.png",
  image: "https://mantraassist.com/images/logo.png",
  description:
    "MantraAssist is an AI-powered healthcare automation platform designed to simplify operations for doctors, clinics, and healthcare organizations. Trusted by 500+ healthcare partners globally, MantraAssist provides intelligent AI voice agents to automate patient calls, appointment scheduling, intake, reminders, and follow-ups. With seamless integration into leading EHR and practice management systems, MantraAssist delivers 24/7 support via voice, text, and email—helping medical teams save time, reduce administrative burden, and improve patient communication.",
  foundingDate: siteConfig.foundingDate,
  email: siteConfig.email,
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Global",
  },
  knowsAbout: [
    "Healthcare Automation",
    "AI Voice Agents",
    "Virtual Medical Receptionist",
    "Patient Intake Automation",
    "Clinic Workflow Automation",
    "Medical Office Automation",
    "Healthcare AI Software",
    "Appointment Scheduling Systems",
    "EHR Integration",
    "Patient Communication Automation",
  ],
  keywords: [
    "AI receptionist",
    "healthcare automation",
    "AI for clinics",
    "voice AI for doctors",
    "clinic automation software",
    "AI phone agent",
    "patient intake automation",
    "medical office automation",
    "virtual receptionist for clinics",
    "healthcare AI software",
  ],
  sameAs: siteConfig.socialSameAs,
};
