"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { desktopNavItems, headerCta, mobileNavItems } from "@/data/navigation";
import styles from "./Header.module.css";

function CaretDownIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.caretIcon}
      viewBox="0 0 320 512"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M31.3 192h257.3c17.8 0 26.7 21.5 14.1 34.1L174.1 354.8c-7.8 7.8-20.5 7.8-28.3 0L17.2 226.1C4.6 213.5 13.5 192 31.3 192z" />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDesktopMenu(null);
        setOpenMobileMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className={styles.siteHeader}>
      {/* Desktop Navigation */}
      <div className={styles.desktopBar}>
        <div className={styles.desktopInner}>
          <div className={styles.logoWrap}>
            <Link href="/" className={styles.logoLink}>
              <Image
                src="/images/logo.png"
                alt="MantraAssist"
                width={500}
                height={81}
                priority
                className={styles.logoImg}
              />
            </Link>
          </div>

          <nav aria-label="Menu" className={styles.desktopNav}>
            <ul className={styles.navList}>
              {desktopNavItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isOpen = openDesktopMenu === item.id;

                if (hasChildren) {
                  return (
                    <li
                      key={item.id}
                      className={`${styles.navItem} ${
                        isOpen ? styles.navItemOpen : ""
                      }`}
                      onMouseEnter={() => setOpenDesktopMenu(item.id)}
                      onMouseLeave={() => setOpenDesktopMenu(null)}
                    >
                      <button
                        type="button"
                        className={styles.navLink}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        onClick={() =>
                          setOpenDesktopMenu(isOpen ? null : item.id)
                        }
                      >
                        <span>{item.label}</span>
                        <CaretDownIcon />
                      </button>
                      <ul className={styles.subMenu}>
                        {item.children?.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              className={styles.subMenuLink}
                              onClick={() => setOpenDesktopMenu(null)}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }

                if (item.external) {
                  return (
                    <li key={item.id} className={styles.navItem}>
                      <a href={item.href} className={styles.navLink}>
                        {item.label}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={item.id} className={styles.navItem}>
                    <Link href={item.href} className={styles.navLink}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.ctaWrap}>
            <a href={headerCta.href} className={styles.ctaButton}>
              {headerCta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Navigation */}
      <div className={styles.mobileBar}>
        <div className={styles.mobileInner}>
          <div className={styles.mobileLogoWrap}>
            <Link href="/" className={styles.logoLink}>
              <Image
                src="/images/logo.png"
                alt="MantraAssist"
                width={500}
                height={81}
                priority
                className={styles.mobileLogoImg}
              />
            </Link>
          </div>

          <button
            type="button"
            className={styles.burgerBtn}
            aria-label="Menu Toggle"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <svg
                aria-hidden="true"
                className={styles.burgerIcon}
                viewBox="0 0 1000 1000"
              >
                <path d="M742 167L500 408 258 167C246 154 233 150 217 150 196 150 179 158 167 167 154 179 150 196 150 212 150 229 154 242 171 254L408 500 167 742C138 771 138 800 167 829 196 858 225 858 254 829L496 587 738 829C750 842 767 846 783 846 800 846 817 842 829 829 842 817 846 804 846 783 846 767 842 750 829 737L588 500 833 258C863 229 863 200 833 171 804 137 775 137 742 167Z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className={styles.burgerIcon}
                viewBox="0 0 1000 1000"
              >
                <path d="M104 333H896C929 333 958 304 958 271S929 208 896 208H104C71 208 42 237 42 271S71 333 104 333ZM104 583H896C929 583 958 554 958 521S929 458 896 458H104C71 458 42 487 42 521S71 583 104 583ZM104 833H896C929 833 958 804 958 771S929 708 896 708H104C71 708 42 737 42 771S71 833 104 833Z" />
              </svg>
            )}
          </button>
        </div>

        {mobileOpen ? (
          <nav aria-label="Mobile Menu" className={styles.mobileDrawer}>
            <ul className={styles.mobileMenuList}>
              {mobileNavItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isOpen = openMobileMenu === item.id;

                if (hasChildren) {
                  return (
                    <li key={item.id} className={styles.mobileMenuItem}>
                      <button
                        type="button"
                        className={styles.mobileMenuTrigger}
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenMobileMenu(isOpen ? null : item.id)
                        }
                      >
                        <span>{item.label}</span>
                        <CaretDownIcon />
                      </button>
                      {isOpen ? (
                        <ul className={styles.mobileSubList}>
                          {item.children?.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                className={styles.mobileSubLink}
                                onClick={() => setMobileOpen(false)}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                }

                if (item.external || item.href.startsWith("#")) {
                  return (
                    <li key={item.id} className={styles.mobileMenuItem}>
                      <a
                        href={item.href}
                        className={styles.mobileMenuLink}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={item.id} className={styles.mobileMenuItem}>
                    <Link
                      href={item.href}
                      className={styles.mobileMenuLink}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
