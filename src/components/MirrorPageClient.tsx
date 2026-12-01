"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import routeStylesheetsData from "@/data/routeStylesheets.json";
import Swiper from "swiper";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import {
  DEFAULT_COUNTRY_ISO2,
  PHONE_COUNTRIES,
  validatePhoneForCountry,
  type PhoneCountry,
} from "@/lib/phoneCountries";
import { initMantraNetwork } from "@/lib/mantraNetwork";

const routeStylesheets = routeStylesheetsData as Record<string, string[]>;

function startTopProgressBar() {
  if (typeof document === "undefined") return;
  let bar = document.getElementById("mantra-top-progress");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "mantra-top-progress";
    document.body.appendChild(bar);
  }
  bar.classList.remove("is-loaded");
  void bar.offsetWidth;
  bar.classList.add("is-loading");
}

function completeTopProgressBar() {
  if (typeof document === "undefined") return;
  const bar = document.getElementById("mantra-top-progress");
  if (bar) {
    bar.classList.remove("is-loading");
    bar.classList.add("is-loaded");
    setTimeout(() => {
      bar.remove();
    }, 400);
  }
}

interface MirrorPageClientProps {
  bodyClass: string;
  bodyHtml: string;
  stylesheets: string[];
  jsonLd: string[];
  topSection?: React.ReactNode;
}

interface ElementorCarouselSettings {
  slides_to_show?: string | number;
  slides_to_show_tablet?: string | number;
  slides_to_show_mobile?: string | number;
  navigation?: string;
  image_spacing_custom?: { size?: number | string };
  image_spacing_custom_tablet?: { size?: number | string };
  image_spacing_custom_mobile?: { size?: number | string };
  autoplay_speed?: number | string;
  speed?: number | string;
  autoplay?: string;
  infinite?: string;
  pause_on_hover?: string;
}

interface ElementorAccordionSettings {
  max_items_expended?: string;
}

function formatWithDelimiter(value: number, decimals: number, delimiter: string): string {
  const fixed = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  if (!delimiter) return fixed;
  const [intPart, decPart] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, delimiter);
  return decPart !== undefined ? `${grouped}.${decPart}` : grouped;
}

export function MirrorPageClient({
  bodyClass,
  bodyHtml,
  stylesheets,
  jsonLd,
  topSection,
}: MirrorPageClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Sync original WordPress/Elementor body classes onto document.body before paint
  useLayoutEffect(() => {
    if (bodyClass) {
      document.body.className = bodyClass;
    }
  }, [bodyClass]);

  // Ensure all page stylesheets are in <head> and remain cached to prevent FOUC on client navigation
  useLayoutEffect(() => {
    stylesheets.forEach((href) => {
      if (!document.querySelector(`link[data-mirror-css="${href}"]`)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.setAttribute("data-mirror-css", href);
        document.head.appendChild(link);
      }
    });
  }, [stylesheets]);

  // Attach interactive behaviors: nav toggles, carousels, Mantra Network, accordions, tabs, counters, forms, scroll-to-top, SPA links
  useEffect(() => {
    completeTopProgressBar();
    const root = containerRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];

    // Safe Gravity Forms inline onclick shim (original markup calls gform.submission.handleButtonClick)
    const win = window as unknown as {
      gform?: { submission?: { handleButtonClick?: (el: HTMLElement) => void } };
    };
    win.gform = win.gform || {
      submission: {
        handleButtonClick: () => {},
      },
    };

    // 1. Mobile hamburger menu toggles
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
      const onClick = () => syncMenuToggle();
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          syncMenuToggle();
        }
      };
      toggle.addEventListener("click", onClick);
      toggle.addEventListener("keydown", onKeyDown);
      cleanups.push(() => {
        toggle.removeEventListener("click", onClick);
        toggle.removeEventListener("keydown", onKeyDown);
      });
    });

    // 2. Desktop & Mobile dropdown parent toggles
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAllDesktop();
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    cleanups.push(() => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    });

    // Mobile submenu parent toggles
    const subParents = root.querySelectorAll<HTMLElement>(
      ".elementor-nav-menu--dropdown .menu-item-has-children > a",
    );
    subParents.forEach((link) => {
      const onClick = (e: Event) => {
        if (link.getAttribute("href") === "#") {
          e.preventDefault();
          const sub = link.nextElementSibling as HTMLElement | null;
          if (sub) {
            const open = sub.style.display === "block";
            sub.style.display = open ? "none" : "block";
            link.setAttribute("aria-expanded", String(!open));
            const dropdown = link.closest<HTMLElement>(".elementor-nav-menu--dropdown");
            if (dropdown) {
              dropdown.style.setProperty("--menu-height", `${dropdown.scrollHeight}px`);
            }
          }
        }
      };
      link.addEventListener("click", onClick);
      cleanups.push(() => link.removeEventListener("click", onClick));
    });

    // 3. Scroll-to-top button (#ast-scroll-top)
    const scrollBtn = root.querySelector<HTMLElement>("#ast-scroll-top");
    if (scrollBtn) {
      const onScroll = () => {
        if (window.scrollY > 300) {
          scrollBtn.classList.add("is-visible");
        } else {
          scrollBtn.classList.remove("is-visible");
        }
      };
      const onClick = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      scrollBtn.addEventListener("click", onClick);
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        scrollBtn.removeEventListener("click", onClick);
      });
    }

    // Sticky Glassmorphic Header on Scroll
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

    // 4. Animated counters (.elementor-counter-number) with delimiter support
    const counters = root.querySelectorAll<HTMLElement>(".elementor-counter-number");
    if (counters.length > 0 && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            if (el.dataset.animated === "1") return;
            el.dataset.animated = "1";
            const toRaw = el.dataset.toValue || el.textContent || "0";
            const toVal = parseFloat(toRaw);
            const fromVal = parseFloat(el.dataset.fromValue || "0");
            const duration = parseInt(el.dataset.duration || "1500", 10);
            const delimiter = el.dataset.delimiter || "";
            const decimals = toRaw.includes(".") ? toRaw.split(".")[1].length : 0;
            const start = performance.now();
            const step = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const val = fromVal + (toVal - fromVal) * progress;
              el.textContent = formatWithDelimiter(val, decimals, delimiter);
              if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.2 },
      );
      counters.forEach((c) => observer.observe(c));
      cleanups.push(() => observer.disconnect());
    }

    // 5. Elementor Image Carousels (.elementor-widget-image-carousel .swiper)
    const carouselWidgets = root.querySelectorAll<HTMLElement>(".elementor-widget-image-carousel");
    carouselWidgets.forEach((widget) => {
      const swiperEl = widget.querySelector<HTMLElement>(".elementor-image-carousel-wrapper.swiper");
      const wrapperEl = swiperEl?.querySelector<HTMLElement>(".swiper-wrapper");
      if (!swiperEl || !wrapperEl) return;

      let settings: ElementorCarouselSettings = {};
      const rawSettings = widget.dataset.settings;
      if (rawSettings) {
        try {
          settings = JSON.parse(rawSettings) as ElementorCarouselSettings;
        } catch {
          settings = {};
        }
      }

      const slidesDesktop = Math.max(1, Number(settings.slides_to_show) || 3);
      const slidesTablet = Math.max(1, Number(settings.slides_to_show_tablet) || slidesDesktop);
      const slidesMobile = Math.max(1, Number(settings.slides_to_show_mobile) || 2);
      const spacingDesktop = Number(settings.image_spacing_custom?.size) || 0;
      const spacingTablet = Number(settings.image_spacing_custom_tablet?.size) || spacingDesktop;
      const spacingMobile = Number(settings.image_spacing_custom_mobile?.size) || spacingDesktop;
      const speed = Number(settings.speed) || 500;
      const isAutoplay = settings.autoplay !== "no";
      const delay = settings.autoplay_speed !== undefined ? Number(settings.autoplay_speed) : 3000;
      const isInfinite = settings.infinite !== "no";
      const pauseOnHover = settings.pause_on_hover === "yes";

      // Swiper loop requires more slides than slidesPerView (ideally >= 2x) for smooth continuous marquee
      const originalSlides = Array.from(wrapperEl.children).filter((el) =>
        el.classList.contains("swiper-slide"),
      );
      const clonedNodes: Element[] = [];
      if (isInfinite && originalSlides.length > 0 && originalSlides.length < slidesDesktop * 2) {
        const copiesNeeded = Math.ceil((slidesDesktop * 2) / originalSlides.length) - 1;
        for (let c = 0; c < copiesNeeded; c++) {
          originalSlides.forEach((slide) => {
            const clone = slide.cloneNode(true) as HTMLElement;
            clone.setAttribute("data-mantra-clone", "1");
            wrapperEl.appendChild(clone);
            clonedNodes.push(clone);
          });
        }
      }

      const prevEl = swiperEl.querySelector<HTMLElement>(".elementor-swiper-button-prev");
      const nextEl = swiperEl.querySelector<HTMLElement>(".elementor-swiper-button-next");
      const paginationEl = swiperEl.querySelector<HTMLElement>(".swiper-pagination");

      const swiperInstance = new Swiper(swiperEl, {
        modules: [Autoplay, Navigation, Pagination],
        loop: isInfinite,
        speed,
        allowTouchMove: true,
        slidesPerView: slidesMobile,
        spaceBetween: spacingMobile,
        breakpoints: {
          768: {
            slidesPerView: slidesTablet,
            spaceBetween: spacingTablet,
          },
          1025: {
            slidesPerView: slidesDesktop,
            spaceBetween: spacingDesktop,
          },
        },
        autoplay: isAutoplay
          ? {
              delay: Number.isFinite(delay) ? delay : 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: pauseOnHover,
            }
          : false,
        navigation:
          prevEl && nextEl
            ? {
                prevEl,
                nextEl,
              }
            : false,
        pagination: paginationEl
          ? {
              el: paginationEl,
              clickable: true,
            }
          : false,
      });

      cleanups.push(() => {
        swiperInstance.destroy(true, true);
        clonedNodes.forEach((n) => n.remove());
      });
    });

    // 6. Mantra Agent Network interactive diagram (.mn-wrap)
    const networkWraps = root.querySelectorAll<HTMLElement>(".mn-wrap");
    networkWraps.forEach((wrap) => {
      cleanups.push(initMantraNetwork(wrap));
    });

    // 7. Elementor Nested Accordion (.e-n-accordion) single-open & keyboard nav
    const nestedAccordions = root.querySelectorAll<HTMLElement>(".elementor-widget-n-accordion");
    nestedAccordions.forEach((widget) => {
      const acc = widget.querySelector<HTMLElement>(".e-n-accordion");
      if (!acc) return;

      let settings: ElementorAccordionSettings = {};
      if (widget.dataset.settings) {
        try {
          settings = JSON.parse(widget.dataset.settings) as ElementorAccordionSettings;
        } catch {
          settings = {};
        }
      }
      const singleExpand = settings.max_items_expended === "one";
      const items = Array.from(
        acc.querySelectorAll<HTMLDetailsElement>(":scope > details.e-n-accordion-item"),
      );

      items.forEach((details, idx) => {
        const summary = details.querySelector<HTMLElement>(":scope > summary");
        const onToggle = () => {
          if (singleExpand && details.open) {
            items.forEach((other) => {
              if (other !== details && other.open) {
                other.open = false;
              }
            });
          }
        };
        const onSummaryKeyDown = (e: KeyboardEvent) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            const nextSummary = items[(idx + 1) % items.length]?.querySelector<HTMLElement>(
              ":scope > summary",
            );
            nextSummary?.focus();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            const prevSummary = items[
              (idx - 1 + items.length) % items.length
            ]?.querySelector<HTMLElement>(":scope > summary");
            prevSummary?.focus();
          } else if (e.key === "Escape") {
            details.open = false;
          }
        };

        details.addEventListener("toggle", onToggle);
        summary?.addEventListener("keydown", onSummaryKeyDown);
        cleanups.push(() => {
          details.removeEventListener("toggle", onToggle);
          summary?.removeEventListener("keydown", onSummaryKeyDown);
        });
      });
    });

    // 8. Classic Elementor Accordion (.elementor-accordion)
    const classicAccordions = root.querySelectorAll<HTMLElement>(".elementor-accordion");
    classicAccordions.forEach((acc) => {
      const items = Array.from(acc.querySelectorAll<HTMLElement>(":scope > .elementor-accordion-item"));
      items.forEach((item) => {
        const title = item.querySelector<HTMLElement>(":scope > .elementor-tab-title");
        const content = item.querySelector<HTMLElement>(":scope > .elementor-tab-content");
        if (!title || !content) return;

        const onClick = (e: Event) => {
          e.preventDefault();
          const isActive = title.classList.contains("elementor-active");
          items.forEach((other) => {
            const ot = other.querySelector<HTMLElement>(":scope > .elementor-tab-title");
            const oc = other.querySelector<HTMLElement>(":scope > .elementor-tab-content");
            ot?.classList.remove("elementor-active");
            ot?.setAttribute("aria-expanded", "false");
            if (oc) {
              oc.classList.remove("elementor-active");
              oc.style.display = "none";
            }
          });
          if (!isActive) {
            title.classList.add("elementor-active");
            title.setAttribute("aria-expanded", "true");
            content.classList.add("elementor-active");
            content.style.display = "block";
          }
        };

        title.addEventListener("click", onClick);
        cleanups.push(() => title.removeEventListener("click", onClick));
      });
    });

    // 9. Elementor Nested Tabs (.e-n-tabs)
    const nestedTabs = root.querySelectorAll<HTMLElement>(".e-n-tabs");
    nestedTabs.forEach((tabsEl) => {
      const triggers = Array.from(
        tabsEl.querySelectorAll<HTMLButtonElement>(":scope > .e-n-tabs-heading > .e-n-tab-title"),
      );
      const panels = Array.from(
        tabsEl.querySelectorAll<HTMLElement>(":scope > .e-n-tabs-content > .e-con"),
      );
      triggers.forEach((btn, idx) => {
        const onClick = () => {
          triggers.forEach((t, i) => {
            const active = i === idx;
            t.setAttribute("aria-selected", String(active));
            t.setAttribute("tabindex", active ? "0" : "-1");
          });
          panels.forEach((p, i) => {
            const active = i === idx;
            p.classList.toggle("e-active", active);
            p.style.display = active ? "" : "none";
          });
        };
        btn.addEventListener("click", onClick);
        cleanups.push(() => btn.removeEventListener("click", onClick));
      });
    });

    // 10. Phone country flag selector (intl-tel-input UI) & Gravity Forms submission
    const phoneCountryMap = new WeakMap<HTMLInputElement, PhoneCountry>();
    const telInputs = root.querySelectorAll<HTMLInputElement>(
      '.ginput_container_phone input[type="tel"]',
    );

    telInputs.forEach((telInput) => {
      if (telInput.closest(".iti")) return;
      const parent = telInput.parentElement;
      if (!parent) return;

      let selectedCountry =
        PHONE_COUNTRIES.find((c) => c.iso2 === DEFAULT_COUNTRY_ISO2) || PHONE_COUNTRIES[0];
      phoneCountryMap.set(telInput, selectedCountry);

      const wrapper = document.createElement("div");
      wrapper.className = "iti iti--allow-dropdown";

      const countryContainer = document.createElement("div");
      countryContainer.className = "iti__country-container";

      const triggerBtn = document.createElement("button");
      triggerBtn.type = "button";
      triggerBtn.className = "iti__selected-country";
      triggerBtn.setAttribute("aria-label", "Select country code");
      triggerBtn.setAttribute("aria-expanded", "false");

      const flagDiv = document.createElement("div");
      flagDiv.className = `iti__flag iti__${selectedCountry.iso2}`;

      const arrowDiv = document.createElement("div");
      arrowDiv.className = "iti__arrow";

      triggerBtn.appendChild(flagDiv);
      triggerBtn.appendChild(arrowDiv);

      const dropdown = document.createElement("div");
      dropdown.className = "iti__dropdown-content";
      dropdown.style.display = "none";

      const list = document.createElement("ul");
      list.className = "iti__country-list";
      list.setAttribute("role", "listbox");

      PHONE_COUNTRIES.forEach((country) => {
        const li = document.createElement("li");
        li.className = "iti__country";
        li.setAttribute("role", "option");

        const itemFlag = document.createElement("div");
        itemFlag.className = `iti__flag iti__${country.iso2}`;

        const nameSpan = document.createElement("span");
        nameSpan.textContent = country.name;

        const dialSpan = document.createElement("span");
        dialSpan.className = "iti__dial-code";
        dialSpan.textContent = country.dialCode;

        li.appendChild(itemFlag);
        li.appendChild(nameSpan);
        li.appendChild(dialSpan);

        li.addEventListener("click", (e) => {
          e.stopPropagation();
          selectedCountry = country;
          phoneCountryMap.set(telInput, country);
          flagDiv.className = `iti__flag iti__${country.iso2}`;
          dropdown.style.display = "none";
          triggerBtn.setAttribute("aria-expanded", "false");
          telInput.focus();
        });

        list.appendChild(li);
      });

      dropdown.appendChild(list);
      countryContainer.appendChild(triggerBtn);
      countryContainer.appendChild(dropdown);

      parent.insertBefore(wrapper, telInput);
      wrapper.appendChild(countryContainer);
      wrapper.appendChild(telInput);

      const onTriggerClick = (e: Event) => {
        e.preventDefault();
        e.stopPropagation();
        const nextOpen = dropdown.style.display === "none";
        dropdown.style.display = nextOpen ? "block" : "none";
        triggerBtn.setAttribute("aria-expanded", String(nextOpen));
      };
      const onOutsidePhoneClick = (e: MouseEvent) => {
        if (!wrapper.contains(e.target as Node)) {
          dropdown.style.display = "none";
          triggerBtn.setAttribute("aria-expanded", "false");
        }
      };

      triggerBtn.addEventListener("click", onTriggerClick);
      document.addEventListener("click", onOutsidePhoneClick);

      cleanups.push(() => {
        triggerBtn.removeEventListener("click", onTriggerClick);
        document.removeEventListener("click", onOutsidePhoneClick);
      });
    });

    const forms = root.querySelectorAll<HTMLFormElement>('form[id^="gform_"]');
    forms.forEach((form) => {
      const onSubmit = async (e: Event) => {
        e.preventDefault();
        const required = form.querySelectorAll<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >('[aria-required="true"]');
        const missing: string[] = [];
        required.forEach((field) => {
          if (!field.value.trim()) {
            missing.push(field.getAttribute("placeholder") || field.name || "Required field");
            field.style.outline = "2px solid #ef4444";
          } else {
            field.style.outline = "";
          }
        });

        let statusEl = form.querySelector<HTMLDivElement>(".mantra-form-status");
        if (!statusEl) {
          statusEl = document.createElement("div");
          statusEl.className = "mantra-form-status";
          statusEl.style.marginTop = "12px";
          statusEl.style.padding = "10px 14px";
          statusEl.style.borderRadius = "8px";
          statusEl.style.fontSize = "14px";
          form.appendChild(statusEl);
        }

        if (missing.length > 0) {
          statusEl.style.background = "#fef2f2";
          statusEl.style.color = "#b91c1c";
          statusEl.textContent = `Please fill in: ${missing.join(", ")}`;
          return;
        }

        const formTel = form.querySelector<HTMLInputElement>(
          '.ginput_container_phone input[type="tel"]',
        );
        let formattedPhone: string | undefined;
        if (formTel) {
          const country = phoneCountryMap.get(formTel) || PHONE_COUNTRIES[0];
          const phoneCheck = validatePhoneForCountry(formTel.value, country);
          if (!phoneCheck.valid) {
            formTel.style.outline = "2px solid #ef4444";
            statusEl.style.background = "#fef2f2";
            statusEl.style.color = "#b91c1c";
            statusEl.textContent = phoneCheck.error || "Invalid phone number.";
            return;
          }
          formTel.style.outline = "";
          formattedPhone = phoneCheck.e164;
        }

        const payload: Record<string, string> = {};
        new FormData(form).forEach((v, k) => {
          if (typeof v === "string") payload[k] = v;
        });
        if (formTel && formattedPhone) {
          payload[formTel.name || "phone"] = formattedPhone;
        }

        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
          if (!res.ok || !data.ok) {
            throw new Error(data.error || "Submission failed");
          }
          statusEl.style.background = "#ecfdf5";
          statusEl.style.color = "#065f46";
          statusEl.textContent = data.message || "Thank you! Your request has been received.";
          form.reset();
        } catch (err) {
          statusEl.style.background = "#fef2f2";
          statusEl.style.color = "#b91c1c";
          statusEl.textContent = err instanceof Error ? err.message : "Submission failed.";
        }
      };
      form.addEventListener("submit", onSubmit);
      cleanups.push(() => form.removeEventListener("submit", onSubmit));
    });

    // 11. Client-side SPA routing for internal links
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
      startTopProgressBar();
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

    const onRootMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (
        href &&
        !href.startsWith("#") &&
        !href.startsWith("http://") &&
        !href.startsWith("https://") &&
        !href.startsWith("mailto:") &&
        !href.startsWith("tel:") &&
        target.getAttribute("target") !== "_blank"
      ) {
        router.prefetch(href);
        const normalized = href === "/" ? "/" : `/${href.replace(/^\/+|\/+$/g, "")}`;
        const cssList = routeStylesheets[normalized];
        if (cssList) {
          cssList.forEach((cssHref) => {
            if (!document.querySelector(`link[data-mirror-css="${cssHref}"]`)) {
              const link = document.createElement("link");
              link.rel = "prefetch";
              link.as = "style";
              link.href = cssHref;
              link.setAttribute("data-mirror-css", cssHref);
              document.head.appendChild(link);
            }
          });
        }
      }
    };

    root.addEventListener("click", onRootClick);
    root.addEventListener("mouseover", onRootMouseOver, { passive: true });
    cleanups.push(() => {
      root.removeEventListener("click", onRootClick);
      root.removeEventListener("mouseover", onRootMouseOver);
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [bodyHtml, router]);

  const headerEndIdx = topSection ? bodyHtml.indexOf("</header>") : -1;
  const pageTag = '<div\nclass="hfeed site" id="page">';
  const pageTagAlt = '<div class="hfeed site" id="page">';
  const pageStartIdx =
    headerEndIdx !== -1
      ? bodyHtml.indexOf("<header")
      : -1;
  const pageWrapperIdx =
    headerEndIdx !== -1
      ? Math.max(bodyHtml.indexOf(pageTag), bodyHtml.indexOf(pageTagAlt))
      : -1;

  if (headerEndIdx !== -1 && pageStartIdx !== -1) {
    const preHeaderHtml =
      pageWrapperIdx !== -1 && pageWrapperIdx < pageStartIdx
        ? bodyHtml.slice(0, pageWrapperIdx)
        : bodyHtml.slice(0, pageStartIdx);
    const headerHtml = bodyHtml.slice(pageStartIdx, headerEndIdx + 9);
    const afterHeaderHtml = bodyHtml.slice(headerEndIdx + 9);

    return (
      <>
        {stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} data-mirror-css={href} />
        ))}
        {jsonLd.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: schema }}
          />
        ))}
        <div ref={containerRef} className="mantra-page-root">
          {preHeaderHtml && (
            <div dangerouslySetInnerHTML={{ __html: preHeaderHtml }} />
          )}
          <div className="hfeed site" id="page">
            <div dangerouslySetInnerHTML={{ __html: headerHtml }} />
            {topSection}
            <div dangerouslySetInnerHTML={{ __html: afterHeaderHtml }} />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {stylesheets.map((href) => (
        <link key={href} rel="stylesheet" href={href} data-mirror-css={href} />
      ))}
      {jsonLd.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema }}
        />
      ))}
      <div
        ref={containerRef}
        className="mantra-page-root"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </>
  );
}
