"use client";

import { useState, type KeyboardEvent } from "react";
import { faqData } from "@/data/home";
import styles from "./CaseStudyFaqSection.module.css";

function PlusIcon() {
  return (
    <svg viewBox="0 0 448 512" aria-hidden="true">
      <path d="M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg viewBox="0 0 448 512" aria-hidden="true">
      <path d="M416 208H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z" />
    </svg>
  );
}

export function FaqAccordion() {
  const defaultId =
    faqData.items.find((item) => item.defaultOpen)?.id ?? faqData.items[0]?.id ?? null;
  const [openId, setOpenId] = useState<string | null>(defaultId);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLElement>, idx: number) {
    if (e.key === "Escape") {
      setOpenId(null);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = faqData.items[(idx + 1) % faqData.items.length];
      document.getElementById(`${next.id}-summary`)?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev =
        faqData.items[(idx - 1 + faqData.items.length) % faqData.items.length];
      document.getElementById(`${prev.id}-summary`)?.focus();
    }
  }

  return (
    <div
      className={styles.accordion}
      aria-label="Accordion. Open links with Enter or Space, close with Escape, and navigate with Arrow Keys"
    >
      {faqData.items.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <details
            key={item.id}
            id={item.id}
            className={styles.accordionItem}
            open={isOpen}
          >
            <summary
              id={`${item.id}-summary`}
              className={styles.accordionSummary}
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              onClick={(e) => {
                e.preventDefault();
                toggleItem(item.id);
              }}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span>{item.question}</span>
              <span className={styles.accordionIcon}>
                {isOpen ? <MinusIcon /> : <PlusIcon />}
              </span>
            </summary>
            {isOpen ? (
              <div
                id={`${item.id}-panel`}
                role="region"
                aria-labelledby={`${item.id}-summary`}
                className={styles.accordionBody}
              >
                <p className={styles.accordionAnswer}>{item.answer}</p>
              </div>
            ) : null}
          </details>
        );
      })}
    </div>
  );
}
