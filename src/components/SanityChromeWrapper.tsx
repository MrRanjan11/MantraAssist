"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import siteChrome from "@/data/siteChrome.json";
import routeStylesheetsData from "@/data/routeStylesheets.json";

const routeStylesheets = routeStylesheetsData as Record<string, string[]>;

const DEFAULT_BODY_CLASS =
  "wp-singular page-template page-template-elementor_header_footer wp-embed-responsive wp-theme-astra ast-desktop ast-page-builder-template ast-no-sidebar astra-4.11.13 ast-inherit-site-logo-transparent ast-hfb-header elementor-default elementor-kit-6";

export function SanityChromeWrapper({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useLayoutEffect(() => {
    document.body.className = DEFAULT_BODY_CLASS;
    if (!document.querySelector('link[data-mirror-css="/assets/css/post-144.css"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "/assets/css/post-144.css";
      link.setAttribute("data-mirror-css", "/assets/css/post-144.css");
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const bar = document.getElementById("mantra-top-progress");
    if (bar) {
      bar.classList.remove("is-loading");
      bar.classList.add("is-loaded");
      setTimeout(() => bar.remove(), 400);
    }

    const root = rootRef.current;
    if (!root) return;
    const cleanups: Array<() => void> = [];

    // Mobile hamburger menu toggles
    const toggles = root.querySelectorAll<HTMLElement>(".elementor-menu-toggle");
    toggles.forEach((toggle) => {
      const syncMenuToggle = () => {
        const isActive = toggle.classList.toggle("elementor-active");
        toggle.setAttribute("aria-expanded", String(isActive));
        const dropdown = toggle.nextElementSibling as HTMLElement | null;
        if (dropdown && dropdown.classList.contains("elementor-nav-menu--dropdown")) {
          dropdown.setAttribute("aria-hidden", String(!isActive));
          if (isActive) {
            dropdown.style.display = "block";
            dropdown.style.setProperty("--menu-height", `${dropdown.scrollHeight}px`);
          } else {
            dropdown.style.display = "";
            dropdown.style.removeProperty("--menu-height");
          }
        }
      };
      toggle.addEventListener("click", syncMenuToggle);
      cleanups.push(() => toggle.removeEventListener("click", syncMenuToggle));
    });

    // Desktop dropdown toggles
    const desktopParents = root.querySelectorAll<HTMLElement>(
      ".elementor-nav-menu--main .menu-item-has-children",
    );
    const closeAllDesktop = () => {
      desktopParents.forEach((li) => {
        li.classList.remove("is-open");
        const anchor = li.querySelector<HTMLElement>(":scope > a");
        anchor?.setAttribute("aria-expanded", "false");
      });
    };

    desktopParents.forEach((li) => {
      const anchor = li.querySelector<HTMLElement>(":scope > a");
      if (!anchor) return;
      const onClick = (e: Event) => {
        if (anchor.getAttribute("href") === "#") {
          e.preventDefault();
          const willOpen = !li.classList.contains("is-open");
          closeAllDesktop();
          if (willOpen) {
            li.classList.add("is-open");
            anchor.setAttribute("aria-expanded", "true");
          }
        }
      };
      anchor.addEventListener("click", onClick);
      cleanups.push(() => anchor.removeEventListener("click", onClick));
    });

    const onDocClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement | null)?.closest(".elementor-nav-menu--main")) {
        closeAllDesktop();
      }
    };
    document.addEventListener("click", onDocClick);
    cleanups.push(() => document.removeEventListener("click", onDocClick));

    // Sticky glassmorphic header on scroll
    const header = root.querySelector<HTMLElement>("header.elementor-134");
    if (header) {
      const onScrollHeader = () => {
        if (window.scrollY > 60) {
          header.classList.add("header-scrolled");
        } else {
          header.classList.remove("header-scrolled");
        }
      };
      onScrollHeader();
      window.addEventListener("scroll", onScrollHeader, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScrollHeader));
    }

    // SPA internal link navigation & CSS prefetching
    const onRootClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        target.getAttribute("target") === "_blank"
      ) {
        return;
      }
      e.preventDefault();
      closeAllDesktop();
      const normalized = href === "/" ? "/" : `/${href.replace(/^\/+|\/+$/g, "")}`;
      const cssList = routeStylesheets[normalized];
      if (cssList) {
        cssList.forEach((cssHref) => {
          if (!document.querySelector(`link[rel="stylesheet"][data-mirror-css="${cssHref}"]`)) {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = cssHref;
            link.setAttribute("data-mirror-css", cssHref);
            document.head.appendChild(link);
          }
        });
      }
      window.scrollTo(0, 0);
      router.push(href);
    };

    root.addEventListener("click", onRootClick);
    cleanups.push(() => root.removeEventListener("click", onRootClick));

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [router]);

  return (
    <div ref={rootRef} className="mantra-page-root">
      <div dangerouslySetInnerHTML={{ __html: siteChrome.headerHtml }} />
      {children}
      <div dangerouslySetInnerHTML={{ __html: siteChrome.footerHtml }} />
    </div>
  );
}
