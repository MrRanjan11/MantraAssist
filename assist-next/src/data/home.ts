export type AgentKey =
  | "interpreter"
  | "triage"
  | "consultant"
  | "coder"
  | "nurse"
  | "pharmacist"
  | "scribe"
  | "receptionist"
  | "researcher";

export interface AgentConfig {
  key: AgentKey;
  title: string;
  label: string;
  orbClass: string;
  pillClass: string;
  url: string;
  features: string[];
}

export interface CarouselLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SolutionItem {
  id: string;
  iconKey:
    | "headphones"
    | "phone-call"
    | "receipt-text"
    | "rx-file"
    | "bell-ring"
    | "nurse-cap";
  title: string;
  description: string;
  pills: string[];
}

export interface SpecialtyItem {
  id: string;
  iconKey: "baby" | "eye" | "bone" | "venus" | "tooth" | "waves";
  title: string;
  description: string;
  href: string;
}

export interface SafetyCardItem {
  id: string;
  iconKey: "user-check" | "brain-circuit" | "handshake";
  title: string;
  description: string;
}

export interface StatCounterItem {
  id: string;
  iconKey: "phone-call" | "file-text" | "receipt-text" | "users";
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface CaseStudyMetric {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const heroData = {
  eyebrow: "AI Employees for Healthcare",
  titleItalic: "AI Team",
  titleRest: "for Healthcare Practice & Patient Engagement",
  description:
    "MantraAssist gives clinics and hospitals a team of AI employees that work 24/7, answering calls, capturing leads, booking appointments, managing follow-ups, supporting patients, and automating administrative workflows.",
  subheading: "Grow faster. Reduce staff dependency. Improve patient experience.",
  ctaLabel: "Book a Demo",
  ctaHref: "#form",
  trustPoints: [
    { id: "hipaa", label: "HIPAA-aligned" },
    { id: "live", label: "Live in 2 weeks" },
    { id: "specialty", label: "Specialty-trained" },
  ],
} as const;

export const agentNetworkData: {
  defaultAgent: AgentKey;
  order: AgentKey[];
  agents: Record<AgentKey, AgentConfig>;
  connections: Record<AgentKey, ("center" | AgentKey)[]>;
} = {
  defaultAgent: "triage",
  order: [
    "triage",
    "coder",
    "pharmacist",
    "receptionist",
    "researcher",
    "scribe",
    "nurse",
    "consultant",
    "interpreter",
  ],
  agents: {
    interpreter: {
      key: "interpreter",
      title: "AI Interpreter",
      label: "Language support",
      orbClass: "orb-orange",
      pillClass: "pill-interpreter",
      url: "#",
      features: [
        "Medical interpretation",
        "Multilingual patient support",
        "Real-time communication",
      ],
    },
    triage: {
      key: "triage",
      title: "AI Triage Nurse",
      label: "Initial assessment",
      orbClass: "orb-green",
      pillClass: "pill-triage",
      url: "#",
      features: [
        "Patient triage",
        "Initial assessment",
        "Urgency prioritization",
      ],
    },
    consultant: {
      key: "consultant",
      title: "AI Consultant",
      label: "Specialist advice",
      orbClass: "orb-blue",
      pillClass: "pill-consultant",
      url: "#",
      features: [
        "Specialist recommendations",
        "Case review",
        "Care plan guidance",
      ],
    },
    coder: {
      key: "coder",
      title: "AI Medical Coder",
      label: "Accurate coding",
      orbClass: "orb-purple",
      pillClass: "pill-coder",
      url: "#",
      features: [
        "Automated ICD-10, CPT & HCC coding",
        "Documentation validation",
        "Revenue optimization & denial prevention",
      ],
    },
    nurse: {
      key: "nurse",
      title: "AI Nurse",
      label: "Patient care",
      orbClass: "orb-gold",
      pillClass: "pill-nurse",
      url: "#",
      features: [
        "Patient monitoring",
        "Care coordination",
        "Clinical support",
      ],
    },
    pharmacist: {
      key: "pharmacist",
      title: "AI Pharmacist",
      label: "Medication support",
      orbClass: "orb-pharma",
      pillClass: "pill-pharmacist",
      url: "#",
      features: [
        "Medication guidance",
        "Prescription support",
        "Drug information",
      ],
    },
    scribe: {
      key: "scribe",
      title: "AI Scribe",
      label: "Clinical documentation",
      orbClass: "orb-red",
      pillClass: "pill-scribe",
      url: "#",
      features: [
        "Clinical note generation",
        "Visit documentation",
        "Chart preparation",
      ],
    },
    receptionist: {
      key: "receptionist",
      title: "AI Receptionist",
      label: "Front desk & scheduling",
      orbClass: "orb-reception",
      pillClass: "pill-receptionist",
      url: "#",
      features: [
        "Appointment scheduling",
        "Patient check-in",
        "Front desk support",
      ],
    },
    researcher: {
      key: "researcher",
      title: "AI Researcher",
      label: "Clinical research",
      orbClass: "orb-pink",
      pillClass: "pill-researcher",
      url: "#",
      features: [
        "Evidence research",
        "Clinical literature review",
        "Knowledge synthesis",
      ],
    },
  },
  connections: {
    interpreter: ["center", "consultant", "nurse", "scribe"],
    consultant: [
      "center",
      "researcher",
      "nurse",
      "scribe",
      "receptionist",
      "pharmacist",
    ],
    nurse: ["center", "interpreter", "consultant", "scribe"],
    scribe: ["center", "consultant", "researcher", "nurse", "receptionist"],
    researcher: ["center", "scribe", "nurse", "receptionist"],
    receptionist: ["center", "scribe", "researcher"],
    pharmacist: ["center", "researcher", "consultant"],
    coder: ["center", "consultant", "scribe"],
    triage: ["center", "consultant", "scribe", "pharmacist", "coder"],
  },
};

export const hospitalCarousel = {
  heading: "Trusted by Leading",
  headingItalic: "Hospitals Worldwide",
  logos: Array.from({ length: 10 }, (_, i): CarouselLogo => {
    const num = 20 + i;
    return {
      src: `/images/${num}.png`,
      alt: `${num}`,
      width: 225,
      height: 100,
    };
  }),
};

export const ehrCarousel = {
  heading: "Plugs into the stack",
  headingItalic: "you already pay for.",
  logos: [
    { src: "/images/aetna-health.png", alt: "aetna health", width: 225, height: 100 },
    { src: "/images/allscripts.png", alt: "allscripts", width: 225, height: 100 },
    { src: "/images/care-cloud.png", alt: "care cloud", width: 225, height: 100 },
    { src: "/images/eclinical-works.png", alt: "eclinical works", width: 225, height: 100 },
    { src: "/images/Epic.png", alt: "Epic", width: 225, height: 100 },
    { src: "/images/meditech.png", alt: "meditech", width: 225, height: 100 },
    { src: "/images/nextgen-healthcare.png", alt: "nextgen healthcare", width: 225, height: 100 },
    { src: "/images/practice-fusion.png", alt: "practice fusion", width: 225, height: 100 },
    { src: "/images/Advanced-MD.png", alt: "Advanced MD", width: 225, height: 100 },
  ] satisfies CarouselLogo[],
};

export const solutionsData = {
  eyebrow: "Solutions",
  headingLine1: "Six AI teammates.",
  headingItalic: "One calm front office.",
  description:
    "Start with the one that hurts most today. Add the rest as your team feels the room get quieter.",
  items: [
    {
      id: "receptionist",
      iconKey: "headphones",
      title: "AI Receptionist",
      description:
        "Picks up on the first ring, day or night. Triages the caller, books the slot, and hands off warm when a human is genuinely needed.",
      pills: ["24/7 pickup", "Multilingual", "Warm transfer"],
    },
    {
      id: "call-center",
      iconKey: "phone-call",
      title: "AI Call Center / CRM",
      description:
        "Outbound recalls, waitlist fills and lead follow-up running on a CRM that knows every prior touchpoint with the patient.",
      pills: ["Waitlist fill", "Lead nurture", "Referral gen."],
    },
    {
      id: "ehr-billing",
      iconKey: "receipt-text",
      title: "AI EHR / Billing",
      description:
        "Codes the encounter, pushes it into your EHR, and flags the claims likely to bounce before they ever leave the practice.",
      pills: ["Auto coding", "Claim checks", "EHR sync"],
    },
    {
      id: "scribe",
      iconKey: "rx-file",
      title: "AI Scribe / Prescriptions",
      description:
        "Ambient listening turns the consult into a structured note & a ready-to-sign prescription before the patient reaches the door.",
      pills: ["Ambient notes", "Specialty templates", "Rx drafts"],
    },
    {
      id: "reminders",
      iconKey: "bell-ring",
      title: "AI Appointment Reminders",
      description:
        "Voice, SMS and WhatsApp nudges timed to how each patient actually responds — with self-serve reschedule built in.",
      pills: ["No-show drop", "Self reschedule", "Prep instructions"],
    },
    {
      id: "nurse",
      iconKey: "nurse-cap",
      title: "AI Nurse",
      description:
        "Handles routine patient interactions, patient education, follow-ups & care coordination – so your clinical team can stay focused on care.",
      pills: ["Routine triage", "Follow-up calls", "Care coordination"],
    },
  ] satisfies SolutionItem[],
};

export const insideRoomData = {
  eyebrow: "Inside the room",
  headingPrefix: "Charting that finishes ",
  headingItalic: "before ",
  headingSuffix: "the patient leaves.",
  description:
    "The scribe listens to the consult, drops the structured note into your EHR, and drafts the prescription for your signature.",
  image: {
    src: "/images/scribe.jpg",
    alt: "Psychiatry telehealth consultation",
    width: 1024,
    height: 768,
  },
  floatingCard: {
    title: "Note ready",
    subtitle: "SOAP note + Rx drafted 40 seconds after the consult ended.",
  },
  bullets: [
    "Templates tuned per specialty, not one generic SOAP shell",
    "Prescriptions drafted with dose, duration and patient instructions",
    "Every note traceable back to the exact moment in the transcript",
    "Works on the phone already in your coat pocket",
  ],
};

export const specialtiesData = {
  eyebrow: "How it works",
  headingPrefix: "Trained on the way",
  headingItalic: "your specialty speaks.",
  description:
    "A fertility coordinator and a dental front desk need different instincts. Our agents arrive with the right ones.",
  items: [
    {
      id: "ivf",
      iconKey: "baby",
      title: "IVF & Fertility",
      description:
        "Cycle-day calls and protocol reminders handled without a missed window.",
      href: "#",
    },
    {
      id: "eye-care",
      iconKey: "eye",
      title: "Eye Care",
      description:
        "Dilation prep, recall cycles and optical order follow-ups on autopilot.",
      href: "/eye-clinic",
    },
    {
      id: "orthopedics",
      iconKey: "bone",
      title: "Orthopedics",
      description:
        "Post-op check-ins, imaging chasing and PT scheduling in one thread.",
      href: "/orthopedic",
    },
    {
      id: "obgyn",
      iconKey: "venus",
      title: "OB-GYN & Women's Health",
      description:
        "Trimester-aware reminders and sensitive, private intake.",
      href: "/women-wellness",
    },
    {
      id: "dental",
      iconKey: "tooth",
      title: "Dental",
      description:
        "Hygiene recalls, treatment plan follow-through and chair-gap filling.",
      href: "#",
    },
    {
      id: "dermatology",
      iconKey: "waves",
      title: "Dermatology",
      description:
        "Cosmetic consult routing, patch-test prep and refill requests.",
      href: "/dermatology",
    },
  ] satisfies SpecialtyItem[],
};

export const safetyByDesignData = {
  eyebrow: "Safety by design",
  headingPrefix: "Autonomous where it's safe,",
  headingItalic: "supervised where it matters.",
  items: [
    {
      id: "clinicians-loop",
      iconKey: "user-check",
      title: "Clinicians stay in the loop",
      description:
        "Every note, prescription and claim waits for a human signature. The agent drafts; your team decides.",
    },
    {
      id: "answers-source",
      iconKey: "brain-circuit",
      title: "Answers with a source",
      description:
        "Ask why an agent said something and you get the transcript timestamp, the protocol and the record it read.",
    },
    {
      id: "escalates",
      iconKey: "handshake",
      title: "Escalates like a good hire",
      description:
        "Anything clinical, upset or unusual is routed to the right person with a summary already written.",
    },
  ] satisfies SafetyCardItem[],
};

export const statsCountersData = {
  eyebrow: "Safety by design",
  headingPrefix: "Agents already doing",
  headingItalic: "the unglamorous work.",
  items: [
    {
      id: "calls",
      iconKey: "phone-call",
      value: 1284000,
      label: "Patient calls answered",
    },
    {
      id: "scribed",
      iconKey: "file-text",
      value: 9400000,
      label: "Minutes scribed",
    },
    {
      id: "claims",
      iconKey: "receipt-text",
      value: 730000,
      label: "Claims prepared",
    },
    {
      id: "clinicians",
      iconKey: "users",
      value: 4200,
      suffix: "+",
      label: "Clinicians supported",
    },
  ] satisfies StatCounterItem[],
};

export const howItWorksData = {
  eyebrow: "How it works",
  headingPrefix: "Two weeks from",
  headingItalic: "first call to live agent.",
  image: {
    src: "/images/doctor-patient-0l84sYmQ.jpg",
    alt: "Psychiatry telehealth consultation",
    width: 1024,
    height: 768,
  },
  floatingCard: {
    title: "Reminder sent",
    subtitle: "Patient confirmed for Thursday 10:15",
  },
  steps: [
    {
      number: "01",
      title: "We map your clinic",
      description:
        "Two calls to learn your schedule rules, providers, payers and the phrases your team already uses.",
    },
    {
      number: "02",
      title: "Agents get trained",
      description:
        "Your protocols, templates and escalation paths become the agent’s playbook — reviewed by your lead before go-live.",
    },
    {
      number: "03",
      title: "Live in your stack",
      description:
        "Connected to your phone line, EHR and calendar. You watch every transcript from day one.",
    },
  ] satisfies HowItWorksStep[],
};

export const caseStudyData = {
  quote:
    "A six-provider orthopedic group moved reminders, recalls and post-op check-ins to MantraAssist. Within one quarter the schedule stopped leaking, and nobody was hired to fix it.",
  metrics: [
    {
      value: 2.8,
      decimals: 1,
      suffix: " hrs",
      label: "given back to each provider every day",
    },
    {
      value: 3.4,
      decimals: 1,
      suffix: "x",
      label: "more recall calls completed per week",
    },
    {
      value: 18,
      prefix: "$",
      suffix: "k",
      label: "monthly revenue recovered from filled gaps",
    },
  ] satisfies CaseStudyMetric[],
};

export const faqData = {
  eyebrow: "Questions, gently answered",
  headingPrefix: "Questions clinics",
  headingItalic: "always ask.",
  items: [
    {
      id: "faq-1",
      question: "Will patients know they're speaking to an AI?",
      answer:
        "Yes. The agent introduces itself as your clinic’s assistant and offers a human at any point. Transparency keeps trust — and keeps you compliant.",
      defaultOpen: true,
    },
    {
      id: "faq-2",
      question: "How long does setup take?",
      answer:
        "Most clinics are live in two weeks: one week to map protocols and connect systems, one week of supervised calls before full handover.",
    },
    {
      id: "faq-3",
      question: "Does it work with our existing phone number?",
      answer:
        "It does. We sit in front of your current line, so patients dial exactly what’s printed on your card.",
    },
    {
      id: "faq-4",
      question: "What happens when the agent doesn't know something?",
      answer:
        "It says so, captures the details, and routes the request to the right team member with a written summary — never a guess.",
    },
    {
      id: "faq-5",
      question: "Can we start with just one agent?",
      answer:
        "Most practices start with the receptionist or reminders, then add scribe and billing once the team trusts the workflow.",
    },
  ] satisfies FaqItem[],
};

export const demoBookingData = {
  eyebrow: "Take the first step",
  headingPrefix: "See MantraAssist answer a call",
  headingItalic: "from your own clinic line.",
  description: "Thirty minutes, live, with your real scenarios. No slide deck.",
  formTitle: "Book your free trial",
  formSubtitle:
    "Answer a couple of questions and we’ll connect you with the right team member.",
  submitLabel: "Book a Trial Session",
};
