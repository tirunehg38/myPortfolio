import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import {
  contactConfig,
  contactSectionMeta as fallbackMeta,
} from "../data/contact";
import { publicApi } from "../lib/api";
import { cn } from "../lib/cn";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = {
  name: "",
  email: "",
  subject: "",
  message: "",
  honeypot: "",
};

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

export default function Contact({ sectionMeta: propMeta }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [sentReceipt, setSentReceipt] = useState(null);

  const meta = propMeta || fallbackMeta;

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
    if (isSubmitting) return;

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
      honeypot: values.honeypot.trim(),
    };

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await publicApi.submitContact(payload);
      setValues(INITIAL_VALUES);
      setErrors({});
      setSentReceipt({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        serverMessage:
          response?.message ||
          "Thank you! Your message has been sent successfully.",
      });
      setFeedback({
        tone: "success",
        text:
          response?.message ||
          "Thank you! Your message has been sent successfully.",
      });
    } catch (err) {
      setFeedback({
        tone: "error",
        text:
          err?.message ||
          "Unable to send message right now. Please try again shortly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetSuccess = () => {
    setSentReceipt(null);
    setFeedback(null);
    setErrors({});
  };

  return (
    <section id="contact" className="relative overflow-x-clip py-14 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={meta.eyebrow}
          title={meta.title}
          accentTitle={meta.accentTitle}
          description={meta.description}
        />

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-white/10 bg-[#201f29]/85 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:mt-10 sm:rounded-3xl sm:p-9">
          {sentReceipt ? (
            <div
              role="status"
              aria-live="polite"
              className="flex flex-col items-center py-6 text-center sm:py-8"
            >
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#22c55e]/35 bg-[#22c55e]/15 text-[#4ade80] shadow-[0_0_32px_rgba(34,197,94,0.2)]">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4ade80]">
                Message Delivered
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f5f5f8]">
                Thank you, {sentReceipt.name}!
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#b4b3c0]">
                {sentReceipt.serverMessage}
              </p>

              <div className="mt-6 w-full max-w-md rounded-2xl border border-white/10 bg-[#17161e]/85 p-4 text-left text-xs text-[#b4b3c0]">
                <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-2">
                  <span className="text-[#8a8999]">Subject</span>
                  <span className="truncate font-semibold text-[#f5f5f8]">
                    {sentReceipt.subject}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-[#8a8999]">Reply Email</span>
                  <span className="truncate font-medium text-[#f8d49a]">
                    {sentReceipt.email}
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleResetSuccess}
                className="mt-7"
              >
                <Send className="h-4 w-4" />
                <span>Send Another Message</span>
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
              className="space-y-5"
            >
              {/* Honeypot input for basic spam protection */}
              <div
                className="pointer-events-none fixed -left-[9999px] top-0 h-0 w-0 overflow-hidden opacity-0"
                aria-hidden="true"
              >
                <label htmlFor="contact-hp-field">Leave this field empty</label>
                <input
                  id="contact-hp-field"
                  name="contact_hp_field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="new-password"
                  data-lpignore="true"
                  data-form-type="other"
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
                    disabled={isSubmitting}
                    placeholder={contactConfig.namePlaceholder}
                    value={values.name}
                    onChange={handleFieldChange("name")}
                    aria-invalid={Boolean(errors.name)}
                    className={cn(
                      getInputClass(Boolean(errors.name)),
                      isSubmitting && "cursor-not-allowed opacity-60"
                    )}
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
                    disabled={isSubmitting}
                    placeholder={contactConfig.emailPlaceholder}
                    value={values.email}
                    onChange={handleFieldChange("email")}
                    aria-invalid={Boolean(errors.email)}
                    className={cn(
                      getInputClass(Boolean(errors.email)),
                      isSubmitting && "cursor-not-allowed opacity-60"
                    )}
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
                  disabled={isSubmitting}
                  placeholder={contactConfig.subjectPlaceholder}
                  value={values.subject}
                  onChange={handleFieldChange("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  className={cn(
                    getInputClass(Boolean(errors.subject)),
                    isSubmitting && "cursor-not-allowed opacity-60"
                  )}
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
                  disabled={isSubmitting}
                  placeholder={contactConfig.messagePlaceholder}
                  value={values.message}
                  onChange={handleFieldChange("message")}
                  aria-invalid={Boolean(errors.message)}
                  className={cn(
                    getInputClass(Boolean(errors.message)),
                    "min-h-[132px] resize-y",
                    isSubmitting && "cursor-not-allowed opacity-60"
                  )}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#ea8a7b]">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedback && feedback.tone === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-[#e06c5a]/35 bg-[#e06c5a]/10 px-4 py-3 text-xs font-medium text-[#ea8a7b]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback.text}</span>
                </div>
              )}

              <Button
                type="submit"
                size="md"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className={cn(
                  "mt-1 w-full py-3.5 transition-all",
                  isSubmitting && "cursor-wait opacity-85"
                )}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{contactConfig.sendingLabel || "Sending message..."}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{contactConfig.submitLabel}</span>
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
