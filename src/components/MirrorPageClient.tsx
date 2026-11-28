"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_COUNTRY_ISO2,
  PHONE_COUNTRIES,
  validatePhoneForCountry,
  type PhoneCountry,
} from "@/lib/phoneCountries";
import { initMantraNetwork } from "@/lib/mantraNetwork";

interface MirrorPageClientProps {
  bodyClass: string;
  bodyHtml: string;
  stylesheets: string[];
  jsonLd: string[];
}

export function MirrorPageClient({
  bodyClass,
  bodyHtml,
  stylesheets,
  jsonLd,
}: MirrorPageClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Sync original WordPress/Elementor body classes onto document.body
  useEffect(() => {
    if (!bodyClass) return;
    const classes = bodyClass.split(/\s+/).filter(Boolean);
    document.body.classList.add(...classes);
    return () => {
      document.body.classList.remove(...classes);
    };
  }, [bodyClass]);

  // Attach interactive behaviors: nav toggles, counters, forms, scroll-to-top, SPA links
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];

    // 1. Mobile hamburger menu toggles
    const toggles = root.querySelectorAll<HTMLElement>(".elementor-menu-toggle");
    toggles.forEach((toggle) => {
      const onClick = () => {
        const isActive = toggle.classList.toggle("elementor-active");
        toggle.setAttribute("aria-expanded", String(isActive));
        const dropdown = toggle.nextElementSibling;
        if (dropdown && dropdown.classList.contains("elementor-nav-menu--dropdown")) {
          dropdown.setAttribute("aria-hidden", String(!isActive));
          (dropdown as HTMLElement).style.display = isActive ? "block" : "";
        }
      };
      toggle.addEventListener("click", onClick);
      cleanups.push(() => toggle.removeEventListener("click", onClick));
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
        scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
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

    // 4. Animated counters (.elementor-counter-number)
    const counters = root.querySelectorAll<HTMLElement>(".elementor-counter-number");
    if (counters.length > 0 && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            if (el.dataset.animated === "1") return;
            el.dataset.animated = "1";
            const toVal = parseFloat(el.dataset.toValue || el.textContent || "0");
            const fromVal = parseFloat(el.dataset.fromValue || "0");
            const duration = parseInt(el.dataset.duration || "1500", 10);
            const decimals = (el.dataset.toValue || "").includes(".")
              ? (el.dataset.toValue || "").split(".")[1].length
              : 0;
            const start = performance.now();
            const step = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const val = fromVal + (toVal - fromVal) * progress;
              el.textContent = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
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

    // 5. Phone country flag selector (intl-tel-input UI) & Gravity Forms submission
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
        const required = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
          '[aria-required="true"]',
        );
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

        // Country-specific phone validation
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

    // 6. Client-side SPA routing for internal links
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
      router.push(href);
    };
    root.addEventListener("click", onRootClick);
    cleanups.push(() => root.removeEventListener("click", onRootClick));

    // 7. Mantra Network hero widget (responsive scaling, SVG connections, collaborators, autoplay)
    cleanups.push(initMantraNetwork(root));

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [bodyHtml, router]);

  return (
    <>
      {stylesheets.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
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
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </>
  );
}
