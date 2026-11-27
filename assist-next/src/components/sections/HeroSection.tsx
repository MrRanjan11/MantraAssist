import { heroData } from "@/data/home";
import { AgentNetwork } from "./AgentNetwork";
import styles from "./HeroSection.module.css";

function TrustIcon({ id }: { id: "hipaa" | "live" | "specialty" }) {
  if (id === "hipaa") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  if (id === "live") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="13" r="7" />
        <path d="M12 10v3l2 1" />
        <path d="M9 3h6" />
        <path d="M12 3v3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3v5a4 4 0 0 0 8 0V3" />
      <path d="M6 3H4" />
      <path d="M14 3h2" />
      <path d="M10 12v2a5 5 0 0 0 10 0v-1" />
      <circle cx="20" cy="11" r="2" />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroInner}>
        <div className={styles.leftCol}>
          <div className={styles.eyebrowWrap}>
            <div className={styles.dividerRow}>
              <span className={styles.dividerLine} aria-hidden="true" />
              <span className={styles.dividerText}>{heroData.eyebrow}</span>
            </div>
          </div>

          <h1 className={styles.heroTitle}>
            <span className={styles.heroTitleItalic}>{heroData.titleItalic} </span>
            {heroData.titleRest}
          </h1>

          <p className={styles.heroDesc}>{heroData.description}</p>

          <h2 className={styles.heroSubheading}>{heroData.subheading}</h2>

          <div className={styles.ctaRow}>
            <a href={heroData.ctaHref} className={styles.ctaButton}>
              <svg viewBox="0 0 448 512" aria-hidden="true">
                <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
              </svg>
              <span>{heroData.ctaLabel}</span>
            </a>
          </div>

          <div className={styles.trustPoints}>
            {heroData.trustPoints.map((tp) => (
              <div key={tp.id} className={styles.trustPoint}>
                <TrustIcon id={tp.id} />
                <span>{tp.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.rightCol}>
          <AgentNetwork />
        </div>
      </div>
    </section>
  );
}
