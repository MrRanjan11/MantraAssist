import Link from "next/link";
import {
  PortableText,
  stegaClean,
  type PortableTextComponents,
} from "next-sanity";
import { urlFor } from "@/sanity/lib/image";
import styles from "./SanityPage.module.css";

export interface SanityDocumentData {
  _id: string;
  _type:
    | "solution"
    | "specialty"
    | "integration"
    | "comparison"
    | "post"
    | "career"
    | "legalPage";
  title?: string;
  name?: string;
  slug?: string;
  // Post
  publishedAt?: string;
  excerpt?: string;
  mainImage?: {
    asset?: { _id?: string; url?: string };
    alt?: string;
  };
  body?: unknown[];
  author?: {
    name?: string;
    role?: string;
    bio?: string;
  };
  categories?: Array<{ _id: string; title: string }>;
  // Solution
  badge?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  metrics?: Array<{ _key?: string; value: string; label: string }>;
  features?: Array<{ _key?: string; title: string; description?: string }>;
  ctaText?: string;
  // Specialty
  headline?: string;
  subheadline?: string;
  keyBenefits?: Array<{ _key?: string; title: string; description?: string }>;
  commonProcedures?: string[];
  // Integration
  category?: string;
  syncCapabilities?: string[];
  status?: string;
  // Comparison
  targetEntity?: string;
  summary?: string;
  keyAdvantages?: string[];
  featureMatrix?: Array<{
    _key?: string;
    feature: string;
    mantraAssist: string;
    alternative: string;
  }>;
  // Career
  department?: string;
  location?: string;
  employmentType?: string;
  description?: string;
  requirements?: string[];
  applyUrl?: string;
  isActive?: boolean;
  // Legal
  lastUpdated?: string;
  content?: unknown[];
}

const ptComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    normal: ({ children }) => <p>{children}</p>,
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const src = urlFor(value).width(1200).auto("format").url();
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={value.alt || "MantraAssist"}
          className={styles.articleImage}
        />
      );
    },
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const external = !href.startsWith("/");
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          style={{ color: "#0284c7", textDecoration: "underline" }}
        >
          {children}
        </a>
      );
    },
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
};

function formatDate(dateStr?: string): string | null {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getTypeLabel(type: SanityDocumentData["_type"]): {
  label: string;
  hubHref: string;
  hubName: string;
} {
  switch (type) {
    case "solution":
      return { label: "AI Solution", hubHref: "/solutions", hubName: "Solutions" };
    case "specialty":
      return {
        label: "Medical Specialty",
        hubHref: "/specializations",
        hubName: "Specializations",
      };
    case "integration":
      return {
        label: "EHR Integration",
        hubHref: "/ehr",
        hubName: "EHR Integrations",
      };
    case "comparison":
      return {
        label: "Platform Comparison",
        hubHref: "/competitors",
        hubName: "Comparisons",
      };
    case "post":
      return { label: "Clinical Insights", hubHref: "/blogs", hubName: "Blogs" };
    case "career":
      return { label: "Careers", hubHref: "/careers", hubName: "Careers" };
    case "legalPage":
      return { label: "Compliance & Legal", hubHref: "/", hubName: "Home" };
  }
}

export function SanityDocumentView({ doc }: { doc: SanityDocumentData }) {
  const typeMeta = getTypeLabel(doc._type);
  const displayTitle =
    doc._type === "solution"
      ? doc.heroHeadline || doc.title || "MantraAssist Solution"
      : doc._type === "specialty"
        ? doc.headline || doc.title || "MantraAssist Specialty"
        : doc.title || doc.name || "MantraAssist";

  const displaySubtitle =
    doc.heroSubheadline ||
    doc.subheadline ||
    doc.summary ||
    doc.excerpt ||
    doc.description;

  const badgeText =
    doc.badge ||
    (doc._type === "career" && doc.department
      ? `${doc.department} • Open Role`
      : doc._type === "integration" && doc.status
        ? `Integration Status: ${stegaClean(doc.status).toUpperCase()}`
        : typeMeta.label);

  const heroImageUrl = doc.mainImage?.asset
    ? urlFor(doc.mainImage).width(1400).auto("format").url()
    : null;

  return (
    <main className={styles.pageShell}>
      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            {typeMeta.hubHref !== "/" && (
              <>
                <Link href={typeMeta.hubHref}>{typeMeta.hubName}</Link>
                <span>/</span>
              </>
            )}
            <span>{doc.title || doc.name}</span>
          </nav>

          {badgeText && <div className={styles.badge}>{badgeText}</div>}
          <h1 className={styles.title}>{displayTitle}</h1>
          {displaySubtitle && (
            <p className={styles.subtitle}>{displaySubtitle}</p>
          )}

          {/* Post Author & Date metadata */}
          {doc._type === "post" && (
            <div className={styles.metaRow}>
              {doc.author?.name && (
                <span className={styles.metaPill}>
                  By {doc.author.name}
                  {doc.author.role ? ` — ${doc.author.role}` : ""}
                </span>
              )}
              {formatDate(doc.publishedAt) && (
                <span className={styles.metaPill}>
                  Published {formatDate(doc.publishedAt)}
                </span>
              )}
              {doc.categories?.map((cat) => (
                <span key={cat._id} className={styles.metaPill}>
                  {cat.title}
                </span>
              ))}
            </div>
          )}

          {/* Career metadata */}
          {doc._type === "career" && (
            <div className={styles.metaRow}>
              {doc.location && (
                <span className={styles.metaPill}>Location: {doc.location}</span>
              )}
              {doc.employmentType && (
                <span className={styles.metaPill}>
                  Type: {doc.employmentType}
                </span>
              )}
            </div>
          )}

          {/* Legal updated date */}
          {doc._type === "legalPage" && formatDate(doc.lastUpdated) && (
            <div className={styles.metaRow}>
              <span className={styles.metaPill}>
                Last Updated: {formatDate(doc.lastUpdated)}
              </span>
            </div>
          )}

          {/* Primary Action CTAs for product, specialty, comparison, career */}
          {(doc._type === "solution" ||
            doc._type === "specialty" ||
            doc._type === "integration" ||
            doc._type === "comparison") && (
            <div className={styles.ctaGroup}>
              <Link href="/request-demo" className={styles.primaryBtn}>
                {doc.ctaText || "Request a Demo"}
              </Link>
              <Link href="/contact-us" className={styles.secondaryBtn}>
                Talk to Clinical AI Team
              </Link>
            </div>
          )}

          {doc._type === "career" && (
            <div className={styles.ctaGroup}>
              <Link
                href={stegaClean(doc.applyUrl) || "/apply-now"}
                className={styles.primaryBtn}
              >
                Apply for This Role
              </Link>
              <Link href="/careers" className={styles.secondaryBtn}>
                View All Open Roles
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Solution Metrics */}
      {doc._type === "solution" && doc.metrics && doc.metrics.length > 0 && (
        <section className={styles.section}>
          <div className={styles.metricsGrid}>
            {doc.metrics.map((m, idx) => (
              <div key={m._key || idx} className={styles.metricCard}>
                <div className={styles.metricValue}>{m.value}</div>
                <div className={styles.metricLabel}>{m.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Solution Features */}
      {doc._type === "solution" && doc.features && doc.features.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Key Capabilities</h2>
          <div className={styles.cardsGrid}>
            {doc.features.map((feat, idx) => (
              <div key={feat._key || idx} className={styles.featureCard}>
                <h3 className={styles.featureCardTitle}>{feat.title}</h3>
                {feat.description && (
                  <p className={styles.featureCardDesc}>{feat.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Specialty Benefits & Procedures */}
      {doc._type === "specialty" &&
        doc.keyBenefits &&
        doc.keyBenefits.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Built for {doc.title} Workflows
            </h2>
            <div className={styles.cardsGrid}>
              {doc.keyBenefits.map((b, idx) => (
                <div key={b._key || idx} className={styles.featureCard}>
                  <h3 className={styles.featureCardTitle}>{b.title}</h3>
                  {b.description && (
                    <p className={styles.featureCardDesc}>{b.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

      {doc._type === "specialty" &&
        doc.commonProcedures &&
        doc.commonProcedures.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Supported Procedures & Visit Types
            </h2>
            <div className={styles.pillList}>
              {doc.commonProcedures.map((proc, idx) => (
                <span key={idx} className={styles.pill}>
                  {proc}
                </span>
              ))}
            </div>
          </section>
        )}

      {/* Integration Sync Capabilities */}
      {doc._type === "integration" &&
        doc.syncCapabilities &&
        doc.syncCapabilities.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              What Syncs with {doc.name || doc.title}
            </h2>
            <ul className={styles.checklist}>
              {doc.syncCapabilities.map((item, idx) => (
                <li key={idx} className={styles.checklistItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

      {/* Comparison Advantages & Feature Matrix */}
      {doc._type === "comparison" &&
        doc.keyAdvantages &&
        doc.keyAdvantages.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Why Clinics Choose MantraAssist</h2>
            <ul className={styles.checklist}>
              {doc.keyAdvantages.map((adv, idx) => (
                <li key={idx} className={styles.checklistItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

      {doc._type === "comparison" &&
        doc.featureMatrix &&
        doc.featureMatrix.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Side-by-Side Comparison</h2>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Capability</th>
                    <th>MantraAssist</th>
                    <th>{doc.targetEntity || "Alternative"}</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.featureMatrix.map((row, idx) => (
                    <tr key={row._key || idx}>
                      <td>
                        <strong>{row.feature}</strong>
                      </td>
                      <td className={styles.mantraCol}>{row.mantraAssist}</td>
                      <td>{row.alternative}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

      {/* Career Requirements */}
      {doc._type === "career" &&
        doc.requirements &&
        doc.requirements.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What We Look For</h2>
            <ul className={styles.checklist}>
              {doc.requirements.map((req, idx) => (
                <li key={idx} className={styles.checklistItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

      {/* Blog Post or Legal Rich Text Body */}
      {(doc._type === "post" || doc._type === "legalPage") && (
        <article className={styles.articleBody}>
          {heroImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={heroImageUrl}
              alt={doc.mainImage?.alt || displayTitle}
              className={styles.articleImage}
            />
          )}
          {Array.isArray(doc.body) && doc.body.length > 0 && (
            <PortableText
              value={doc.body as Parameters<typeof PortableText>[0]["value"]}
              components={ptComponents}
            />
          )}
          {Array.isArray(doc.content) && doc.content.length > 0 && (
            <PortableText
              value={doc.content as Parameters<typeof PortableText>[0]["value"]}
              components={ptComponents}
            />
          )}
          {doc._type === "post" &&
            (!doc.body || doc.body.length === 0) &&
            doc.excerpt && <p>{doc.excerpt}</p>}
        </article>
      )}

      {/* Bottom CTA Banner */}
      <div className={styles.section}>
        <div className={styles.ctaBanner}>
          <div>
            <h2 className={styles.ctaBannerTitle}>
              Ready to Automate Patient Engagement?
            </h2>
            <p className={styles.ctaBannerText}>
              See how MantraAssist AI Receptionists answer every call 24/7,
              book directly into your EHR, and save staff 20+ hours weekly.
            </p>
          </div>
          <Link href="/request-demo" className={styles.primaryBtn}>
            Book a Live Demo
          </Link>
        </div>
      </div>
    </main>
  );
}
