import { demoBookingData } from "@/data/home";
import { TrialBookingForm } from "@/components/ui/TrialBookingForm";
import styles from "./DemoBookingSection.module.css";

export function DemoBookingSection() {
  return (
    <section id="form" className={styles.wrapper}>
      <div className={styles.bannerCard}>
        <div className={styles.grid}>
          <div className={styles.leftCol}>
            <p className={styles.eyebrow}>{demoBookingData.eyebrow}</p>
            <h2 className={styles.heading}>
              {demoBookingData.headingPrefix}{" "}
              <span className={styles.headingItalic}>
                {demoBookingData.headingItalic}
              </span>
            </h2>
            <p className={styles.desc}>{demoBookingData.description}</p>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>{demoBookingData.formTitle}</h2>
              <p className={styles.formSubtitle}>
                {demoBookingData.formSubtitle}
              </p>
              <TrialBookingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
