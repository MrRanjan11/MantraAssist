import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>404 — Page Not Found</p>
        <h1 className={styles.title}>This page isn&apos;t available yet.</h1>
        <p className={styles.desc}>
          The page you requested wasn&apos;t included in this static export or
          may have moved. Return to the MantraAssist homepage or book a live
          demo with our team.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primaryBtn}>
            Back to Home
          </Link>
          <Link href="/#form" className={styles.secondaryBtn}>
            Book a Demo
          </Link>
        </div>
      </div>
    </section>
  );
}
