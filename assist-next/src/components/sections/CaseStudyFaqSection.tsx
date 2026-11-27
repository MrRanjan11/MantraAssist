import { caseStudyData, faqData } from "@/data/home";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { QuoteIcon } from "@/components/ui/Icons";
import { DemoBookingSection } from "./DemoBookingSection";
import { FaqAccordion } from "./FaqAccordion";
import styles from "./CaseStudyFaqSection.module.css";

export function CaseStudyFaqSection() {
  return (
    <section className={styles.section}>
      <div className="ma-container">
        <div className={styles.caseStudyCard}>
          <div className={styles.quoteIcon}>
            <QuoteIcon />
          </div>
          <h2 className={styles.quoteHeading}>{caseStudyData.quote}</h2>
          <hr className={styles.divider} />
          <div className={styles.metricsGrid}>
            {caseStudyData.metrics.map((metric) => (
              <div key={metric.label} className={styles.metricItem}>
                <AnimatedCounter
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  className={styles.metricValue}
                />
                <h2 className={styles.metricLabel}>{metric.label}</h2>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.faqContainer}>
          <h2 className={styles.faqEyebrow}>{faqData.eyebrow}</h2>
          <h2 className={styles.faqHeading}>
            {faqData.headingPrefix}{" "}
            <span className={styles.faqHeadingItalic}>
              {faqData.headingItalic}
            </span>
          </h2>
          <FaqAccordion />
        </div>

        <DemoBookingSection />
      </div>
    </section>
  );
}
