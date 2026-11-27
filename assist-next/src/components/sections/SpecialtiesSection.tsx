import Link from "next/link";
import { specialtiesData } from "@/data/home";
import { SpecialtyIcon } from "@/components/ui/Icons";
import styles from "./SpecialtiesSection.module.css";

function ArrowLongRightIcon() {
  return (
    <svg viewBox="0 0 448 512" aria-hidden="true">
      <path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z" />
    </svg>
  );
}

export function SpecialtiesSection() {
  return (
    <section className={styles.section}>
      <div className="ma-container">
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.eyebrow}>{specialtiesData.eyebrow}</h2>
            <h2 className={styles.heading}>
              {specialtiesData.headingPrefix}{" "}
              <span className={styles.headingItalic}>
                {specialtiesData.headingItalic}
              </span>
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p className={styles.headerDesc}>{specialtiesData.description}</p>
          </div>
        </div>

        <div className={styles.gridWrap}>
          {specialtiesData.items.map((item) => (
            <article key={item.id} className={styles.cell}>
              <div className={styles.iconCircle}>
                <SpecialtyIcon iconKey={item.iconKey} />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
              {item.href === "#" ? (
                <a href="#" className={styles.learnMore}>
                  <ArrowLongRightIcon />
                  <span>Learn More</span>
                </a>
              ) : (
                <Link href={item.href} className={styles.learnMore}>
                  <ArrowLongRightIcon />
                  <span>Learn More</span>
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
