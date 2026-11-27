import { safetyByDesignData, statsCountersData } from "@/data/home";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SafetyIcon, StatIcon } from "@/components/ui/Icons";
import styles from "./SafetyStatsSection.module.css";

export function SafetyStatsSection() {
  return (
    <section className={styles.section}>
      <div className="ma-container">
        <div>
          <h2 className={styles.eyebrow}>{safetyByDesignData.eyebrow}</h2>
          <h2 className={styles.heading}>
            {safetyByDesignData.headingPrefix}{" "}
            <span className={styles.headingItalic}>
              {safetyByDesignData.headingItalic}
            </span>
          </h2>

          <div className={styles.safetyGrid}>
            {safetyByDesignData.items.map((item) => (
              <article key={item.id} className={`${styles.safetyCard} card-lift`}>
                <div className={styles.safetyIcon}>
                  <SafetyIcon iconKey={item.iconKey} />
                </div>
                <h2 className={styles.safetyTitle}>{item.title}</h2>
                <p className={styles.safetyDesc}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.statsBlock}>
          <h2 className={styles.eyebrow}>{statsCountersData.eyebrow}</h2>
          <h2 className={styles.heading}>
            {statsCountersData.headingPrefix}{" "}
            <span className={styles.headingItalic}>
              {statsCountersData.headingItalic}
            </span>
          </h2>

          <div className={styles.statsGrid}>
            {statsCountersData.items.map((item, idx) => (
              <article
                key={item.id}
                className={`${styles.statCard} ${
                  idx > 0 ? styles.statCardWhiteIcon : ""
                } card-lift`}
              >
                <div className={styles.statIconCircle}>
                  <StatIcon iconKey={item.iconKey} />
                </div>
                <AnimatedCounter
                  value={item.value}
                  decimals={item.decimals}
                  prefix={item.prefix}
                  suffix={item.suffix}
                  className={styles.counterNumber}
                />
                <h2 className={styles.statLabel}>{item.label}</h2>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
