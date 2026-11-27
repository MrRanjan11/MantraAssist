import Image from "next/image";
import { insideRoomData, solutionsData } from "@/data/home";
import { SolutionIcon } from "@/components/ui/Icons";
import styles from "./SolutionsSection.module.css";

export function SolutionsSection() {
  return (
    <section className={styles.section}>
      <div className="ma-container">
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.eyebrow}>{solutionsData.eyebrow}</h2>
            <h2 className={styles.heading}>
              {solutionsData.headingLine1}
              <br />
              <span className={styles.headingItalic}>
                {solutionsData.headingItalic}
              </span>
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p className={styles.headerDesc}>{solutionsData.description}</p>
          </div>
        </div>

        <div className={styles.cardsGrid}>
          {solutionsData.items.map((item) => (
            <article key={item.id} className={`${styles.card} card-lift`}>
              <div className={styles.iconCircle}>
                <SolutionIcon iconKey={item.iconKey} />
              </div>
              <h2 className={styles.cardTitle}>{item.title}</h2>
              <p className={styles.cardDesc}>{item.description}</p>
              <div className={styles.featurePills}>
                {item.pills.map((pill) => (
                  <span key={pill} className={styles.featurePill}>
                    {pill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className={styles.insideRoom}>
          <div className={styles.roomLeft}>
            <div className={styles.tmImageCard}>
              <Image
                src={insideRoomData.image.src}
                alt={insideRoomData.image.alt}
                width={insideRoomData.image.width}
                height={insideRoomData.image.height}
              />
              <div className={styles.tmHipaaCard}>
                <div className={styles.tmHipaaIcon}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
                    <path d="M9.5 12l1.7 1.7 3.5-3.5" />
                  </svg>
                </div>
                <div className={styles.tmHipaaText}>
                  <div className={styles.tmHipaaTitle}>
                    {insideRoomData.floatingCard.title}
                  </div>
                  <div className={styles.tmHipaaSubtitle}>
                    {insideRoomData.floatingCard.subtitle}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.roomRight}>
            <h2 className={styles.eyebrow}>{insideRoomData.eyebrow}</h2>
            <h2 className={styles.roomHeading}>
              {insideRoomData.headingPrefix}
              <span className={styles.headingItalic}>
                {insideRoomData.headingItalic}
              </span>
              {insideRoomData.headingSuffix}
            </h2>
            <p className={styles.roomDesc}>{insideRoomData.description}</p>

            <ul className={styles.checkList}>
              {insideRoomData.bullets.map((bullet) => (
                <li key={bullet} className={styles.checkItem}>
                  <span className={styles.checkIcon} aria-hidden="true">
                    <svg viewBox="0 0 512 512">
                      <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
                    </svg>
                  </span>
                  <span className={styles.checkText}>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
