import Link from "next/link";
import styles from "./SanityPage.module.css";

export interface SanityHubItem {
  _id: string;
  title?: string;
  name?: string;
  slug: string;
  meta?: string;
  description?: string;
  href: string;
}

export function SanityCollectionSection({
  heading,
  subheading,
  items,
}: {
  heading: string;
  subheading: string;
  items: SanityHubItem[];
}) {
  if (!items || items.length === 0) return null;

  return (
    <section className={styles.hubSection}>
      <div className={styles.hubInner}>
        <div className={styles.hubHeader}>
          <h2 className={styles.hubHeading}>{heading}</h2>
          <span className={styles.hubSub}>{subheading}</span>
        </div>
        <div className={styles.hubGrid}>
          {items.map((item) => (
            <Link key={item._id} href={item.href} className={styles.hubCard}>
              <div>
                {item.meta && (
                  <div className={styles.hubCardMeta}>{item.meta}</div>
                )}
                <h3 className={styles.hubCardTitle}>
                  {item.title || item.name}
                </h3>
                {item.description && (
                  <p className={styles.hubCardDesc}>{item.description}</p>
                )}
              </div>
              <span className={styles.hubCardLink}>Read more →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
