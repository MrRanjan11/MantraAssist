"use client";

import { useState, type FormEvent } from "react";
import { demoBookingData } from "@/data/home";
import styles from "@/components/sections/DemoBookingSection.module.css";

interface FormValues {
  name: string;
  jobTitle: string;
  practiceName: string;
  email: string;
  phone: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  jobTitle: "",
  practiceName: "",
  email: "",
  phone: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function TrialBookingForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  function validate(data: FormValues): FormErrors {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = "Please enter your name.";
    if (!data.jobTitle.trim()) next.jobTitle = "Please enter your job title.";
    if (!data.practiceName.trim()) {
      next.practiceName = "Please enter your practice or company name.";
    }
    if (!data.email.trim() || !EMAIL_RE.test(data.email.trim())) {
      next.email = "Please enter a valid work email.";
    }
    if (!data.phone.trim() || data.phone.replace(/\D/g, "").length < 7) {
      next.phone = "Please enter a valid contact number.";
    }
    return next;
  }

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error" || status === "success") {
      setStatus("idle");
      setServerMessage("");
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerMessage(
          data.message || "Something went wrong. Please try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thanks for reaching out! Our team will contact you shortly."
      );
      setValues(initialValues);
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please try again in a moment.");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.fieldGroup}>
        <label htmlFor="trial-name" className="screen-reader-text">
          Name (Required)
        </label>
        <input
          id="trial-name"
          name="name"
          type="text"
          placeholder="Name"
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
        />
        {errors.name ? (
          <span className={styles.fieldError} role="alert">
            {errors.name}
          </span>
        ) : null}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="trial-job-title" className="screen-reader-text">
          Job Title (Required)
        </label>
        <input
          id="trial-job-title"
          name="jobTitle"
          type="text"
          placeholder="Job Title"
          value={values.jobTitle}
          onChange={(e) => handleChange("jobTitle", e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.jobTitle)}
          className={`${styles.input} ${
            errors.jobTitle ? styles.inputError : ""
          }`}
        />
        {errors.jobTitle ? (
          <span className={styles.fieldError} role="alert">
            {errors.jobTitle}
          </span>
        ) : null}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="trial-practice" className="screen-reader-text">
          Practice/Company Name (Required)
        </label>
        <input
          id="trial-practice"
          name="practiceName"
          type="text"
          placeholder="Practice/Company Name"
          value={values.practiceName}
          onChange={(e) => handleChange("practiceName", e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.practiceName)}
          className={`${styles.input} ${
            errors.practiceName ? styles.inputError : ""
          }`}
        />
        {errors.practiceName ? (
          <span className={styles.fieldError} role="alert">
            {errors.practiceName}
          </span>
        ) : null}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="trial-email" className="screen-reader-text">
          Work Email (Required)
        </label>
        <input
          id="trial-email"
          name="email"
          type="email"
          placeholder="Email"
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
        />
        {errors.email ? (
          <span className={styles.fieldError} role="alert">
            {errors.email}
          </span>
        ) : null}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="trial-phone" className="screen-reader-text">
          Phone (Required)
        </label>
        <input
          id="trial-phone"
          name="phone"
          type="tel"
          placeholder="Contact Number"
          value={values.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.phone)}
          className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
        />
        {errors.phone ? (
          <span className={styles.fieldError} role="alert">
            {errors.phone}
          </span>
        ) : null}
      </div>

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Submitting..." : demoBookingData.submitLabel}
      </button>

      {status === "success" && serverMessage ? (
        <div
          className={`${styles.statusMessage} ${styles.statusSuccess}`}
          role="status"
        >
          {serverMessage}
        </div>
      ) : null}

      {status === "error" && serverMessage ? (
        <div
          className={`${styles.statusMessage} ${styles.statusError}`}
          role="alert"
        >
          {serverMessage}
        </div>
      ) : null}
    </form>
  );
}
