import Link from "next/link";
import {
  complianceBadges,
  footerBrand,
  footerColumns,
  footerLegal,
  socialLinks,
} from "@/data/navigation";
import { SocialIcon } from "@/components/ui/Icons";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.topGrid}>
          <div>
            <p className={styles.brandHeading}>
              <Link href={footerBrand.href}>{footerBrand.title}</Link>
            </p>
            <p className={styles.brandDesc}>{footerBrand.description}</p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className={styles.colHeading}>{col.title}</p>
              <ul className={styles.linkList}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.complianceBadges}>
          {complianceBadges.map((badge) => (
            <span key={badge} className={styles.complianceBadge}>
              {badge}
            </span>
          ))}
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>{footerLegal.copyright}</p>

          <div className={styles.legalLinks}>
            {footerLegal.links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.socialIcons} role="list">
            {socialLinks.map((social) => (
              <span key={social.key} role="listitem">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIcon}
                  aria-label={social.label}
                >
                  <span className="screen-reader-text">{social.label}</span>
                  <SocialIcon iconKey={social.key} />
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
