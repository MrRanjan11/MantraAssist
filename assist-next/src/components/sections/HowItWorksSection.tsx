import Image from "next/image";
import { howItWorksData } from "@/data/home";
import styles from "./HowItWorksSection.module.css";

export function HowItWorksSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.leftCol}>
          <h2 className={styles.eyebrow}>{howItWorksData.eyebrow}</h2>
          <h2 className={styles.heading}>
            {howItWorksData.headingPrefix}{" "}
            <span className={styles.headingItalic}>
              {howItWorksData.headingItalic}
            </span>
          </h2>

          <div className={styles.psychImageCard}>
            <Image
              src={howItWorksData.image.src}
              alt={howItWorksData.image.alt}
              width={howItWorksData.image.width}
              height={howItWorksData.image.height}
            />
            <div className={styles.psychNoteCard}>
              <div className={styles.psychNoteIcon}>
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M3 10h18" />
                  <path d="m9 16 2 2 4-4" />
                </svg>
              </div>
              <div className={styles.psychNoteText}>
                <div className={styles.psychNoteTitle}>
                  {howItWorksData.floatingCard.title}
                </div>
                <div className={styles.psychNoteSubtitle}>
                  {howItWorksData.floatingCard.subtitle}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.rightCol}>
          {howItWorksData.steps.map((step) => (
            <div key={step.number} className={styles.stepRow}>
              <h2 className={styles.stepNum}>{step.number}</h2>
              <h2 className={styles.stepTitle}>{step.title}</h2>
              <p className={styles.stepDesc}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
