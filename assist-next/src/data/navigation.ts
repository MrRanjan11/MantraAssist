export interface NavSubItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  children?: NavSubItem[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export type SocialKey =
  | "facebook"
  | "linkedin"
  | "x-twitter"
  | "youtube"
  | "instagram";

export interface SocialLink {
  key: SocialKey;
  label: string;
  href: string;
}

export const desktopNavItems: NavItem[] = [
  {
    id: "solutions",
    label: "Our Solutions",
    href: "#",
    children: [
      { label: "Voice AI", href: "/voice-ai" },
      { label: "Call center automation", href: "/call-center-automation" },
      { label: "Appointment Automation", href: "/appointment-automation" },
      { label: "Revenue Cycle Management", href: "/revenue-cycle-management" },
      { label: "Value Based Care", href: "/value-based-care" },
    ],
  },
  {
    id: "specialities",
    label: "Specialities",
    href: "#",
    children: [
      { label: "Dermatology", href: "/dermatology" },
      { label: "Eye Clinic", href: "/eye-clinic" },
      { label: "Women Wellness", href: "/women-wellness" },
      { label: "Orthopedic", href: "/orthopedic" },
    ],
  },
  {
    id: "who-we-are",
    label: "Who We Are",
    href: "#",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    href: "/pricing",
  },
  {
    id: "login",
    label: "Login",
    href: "https://app.mantraassist.com/login",
    external: true,
  },
];

export const mobileNavItems: NavItem[] = [
  {
    id: "m-solutions",
    label: "Our Solutions",
    href: "#",
    children: [
      { label: "Voice AI", href: "/voice-ai" },
      { label: "Appointment Automation", href: "/appointment-automation" },
      { label: "Call center automation", href: "/call-center-automation" },
      { label: "Revenue Cycle Management", href: "/revenue-cycle-management" },
      { label: "Value Based Care", href: "/value-based-care" },
    ],
  },
  {
    id: "m-specialities",
    label: "Specialities",
    href: "#",
    children: [
      { label: "Dermatology", href: "/dermatology" },
      { label: "Eye Clinic", href: "/eye-clinic" },
      { label: "Women Wellness", href: "/women-wellness" },
      { label: "Orthopedic", href: "/orthopedic" },
    ],
  },
  {
    id: "m-who-we-are",
    label: "Who We Are",
    href: "#",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    id: "m-pricing",
    label: "Pricing",
    href: "/pricing",
  },
  {
    id: "m-login",
    label: "Login",
    href: "https://app.mantraassist.com/login",
    external: true,
  },
  {
    id: "m-request-demo",
    label: "Request Demo",
    href: "#form",
  },
];

export const headerCta = {
  label: "Request Demo",
  href: "#form",
};

export const footerBrand = {
  title: "MantraAssist",
  href: "/",
  description:
    "Empowering healthcare providers to automate patient interactions and administrative tasks, enhancing efficiency, reducing costs, and improving patient outcomes.",
};

export const footerColumns: FooterColumn[] = [
  {
    title: "Our Solutions",
    links: [
      { label: "Voice AI", href: "/voice-ai" },
      { label: "Call Center Automation", href: "/call-center-automation" },
      { label: "Appointment Automation", href: "/appointment-automation" },
      { label: "Revenue Cycle Management", href: "/revenue-cycle-management" },
      { label: "Value Based Care", href: "/value-based-care" },
    ],
  },
  {
    title: "Specialities",
    links: [
      { label: "Dermatology", href: "/dermatology" },
      { label: "Orthopedics", href: "/orthopedic" },
      { label: "Eye Clinics", href: "/eye-clinic" },
      { label: "Women Wellness", href: "/women-wellness" },
    ],
  },
  {
    title: "Who We Are",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Careers", href: "/career" },
      { label: "Reviews", href: "/reviews" },
      { label: "Blogs", href: "/blogs" },
    ],
  },
];

export const complianceBadges = [
  "GDPR Compliant",
  "SOC II Certified",
  "ISO 27001",
  "Data Protected",
];

export const footerLegal = {
  copyright: "Copyright © 2026 MantraAssist | All Rights Reserved",
  links: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
};

export const socialLinks: SocialLink[] = [
  {
    key: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/mantraassist/",
  },
  {
    key: "linkedin",
    label: "Linkedin",
    href: "https://www.linkedin.com/company/mantraassist/",
  },
  {
    key: "x-twitter",
    label: "X-twitter",
    href: "https://x.com/MantraAssist",
  },
  {
    key: "youtube",
    label: "Youtube",
    href: "https://www.youtube.com/@mantra.assist",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/mantraassist/",
  },
];
