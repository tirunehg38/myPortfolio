import { useState } from "react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { profile } from "../data/profile";
import { contactConfig, contactSectionMeta } from "../data/contact";
import { cn } from "../lib/cn";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = {
  name: "",
  email: "",
  subject: "",
  message: "",
  honeypot: "",
};

function SendIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4Z" />
    </svg>
  );
}

function validateContactForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

const INPUT_BASE_CLASS =
  "mt-2 w-full rounded-xl border bg-[#262532]/90 px-4 py-3 text-sm text-[#f5f5f8] placeholder-[#727182] transition-colors focus:outline-none focus:ring-1";

function getInputClass(hasError) {
  return cn(
    INPUT_BASE_CLASS,
    hasError
      ? "border-[#e06c5a]/70 focus:border-[#e06c5a] focus:ring-[#e06c5a]/40"
      : "border-white/10 focus:border-[#f8d49a]/60 focus:ring-[#f8d49a]/35"
  );
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const targetEmail = (contactConfig.email || profile.email || "").trim();
  const formEndpoint = contactConfig.formEndpoint.trim();

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (feedback) setFeedback(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silently ignore automated bot submissions filling the hidden honeypot
    if (values.honeypot.trim()) {
      setValues(INITIAL_VALUES);
      return;
    }

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback(null);
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    if (formEndpoint) {
      setIsSubmitting(true);
      setFeedback(null);

      try {
        const response = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`Submission failed (${response.status})`);
        }

        setValues(INITIAL_VALUES);
        setErrors({});
        setFeedback({
          tone: "success",
          text: "Thank you! Your message has been sent successfully.",
        });
      } catch {
        setFeedback({
          tone: "error",
          text: "Unable to send message right now. Please try again shortly.",
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (targetEmail && typeof window !== "undefined") {
      const mailtoBody = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;
      const mailtoHref = `mailto:${encodeURIComponent(
        targetEmail
      )}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(
        mailtoBody
      )}`;
      window.location.href = mailtoHref;
      setFeedback({
        tone: "success",
        text: `Opening your email client to send this message to ${targetEmail}.`,
      });
      return;
    }

    setFeedback({
      tone: "info",
      text: "Form validated. Set your email or formEndpoint in src/data/contact.js (or profile.js) to enable live message delivery.",
    });
  };

  return (
    <section id="contact" className="relative overflow-x-clip py-14 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={contactSectionMeta.eyebrow}
          title={contactSectionMeta.title}
          accentTitle={contactSectionMeta.accentTitle}
          description={contactSectionMeta.description}
        />

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-white/10 bg-[#201f29]/85 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:mt-10 sm:rounded-3xl sm:p-9">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot input for basic spam protection */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.honeypot}
                onChange={handleFieldChange("honeypot")}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={contactConfig.namePlaceholder}
                  value={values.name}
                  onChange={handleFieldChange("name")}
                  aria-invalid={Boolean(errors.name)}
                  className={getInputClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#ea8a7b]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={contactConfig.emailPlaceholder}
                  value={values.email}
                  onChange={handleFieldChange("email")}
                  aria-invalid={Boolean(errors.email)}
                  className={getInputClass(Boolean(errors.email))}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#ea8a7b]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder={contactConfig.subjectPlaceholder}
                value={values.subject}
                onChange={handleFieldChange("subject")}
                aria-invalid={Boolean(errors.subject)}
                className={getInputClass(Boolean(errors.subject))}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-[#ea8a7b]">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder={contactConfig.messagePlaceholder}
                value={values.message}
                onChange={handleFieldChange("message")}
                aria-invalid={Boolean(errors.message)}
                className={cn(
                  getInputClass(Boolean(errors.message)),
                  "resize-y min-h-[132px]"
                )}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-[#ea8a7b]">
                  {errors.message}
                </p>
              )}
            </div>

            {feedback && (
              <p
                role="status"
                className={cn(
                  "rounded-xl border px-4 py-2.5 text-xs font-medium",
                  feedback.tone === "success" &&
                    "border-[#22c55e]/30 bg-[#22c55e]/10 text-[#4ade80]",
                  feedback.tone === "error" &&
                    "border-[#e06c5a]/30 bg-[#e06c5a]/10 text-[#ea8a7b]",
                  feedback.tone === "info" &&
                    "border-[#f8d49a]/30 bg-[#f8d49a]/10 text-[#f8d49a]"
                )}
              >
                {feedback.text}
              </p>
            )}

            <Button
              type="submit"
              size="md"
              disabled={isSubmitting}
              className="mt-1 w-full py-3.5"
            >
              <SendIcon />
              <span>
                {isSubmitting
                  ? contactConfig.sendingLabel
                  : contactConfig.submitLabel}
              </span>
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
