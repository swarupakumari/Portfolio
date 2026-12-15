"use client";

import { isValidEmail } from "@/utils/check-email";
import { personalData } from "@/utils/data/personal-data";
import { buttonPrimary } from "@/utils/ui";
import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { toast } from "react-toastify";

const EMPTY = { name: "", email: "", message: "" };

const inputCls =
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-[15px] text-fg placeholder:text-faint outline-none transition-colors duration-200 focus:border-accent/70 focus:bg-ink";

function openMailClient({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;
}

function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = (v) => {
    const next = {};
    if (!v.name.trim()) next.name = "Please add your name.";
    if (!v.email.trim()) next.email = "Please add your email.";
    else if (!isValidEmail(v.email.trim())) next.email = "That email doesn't look right.";
    if (!v.message.trim()) next.message = "Please write a short message.";
    return next;
  };

  const update = (field) => (e) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (errors[field]) setErrors(validate(next));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success("Thanks! Your message has been sent.");
        setValues(EMPTY);
        return;
      }

      if (data?.code === "NOT_CONFIGURED") {
        // No mail service configured on the server: hand off to the visitor's email app.
        openMailClient(values);
        toast.info("Opening your email app to send the message.");
        return;
      }

      toast.error(data?.message || `Something went wrong. Please email ${personalData.email}.`);
    } catch {
      toast.error(`Couldn't send right now. Please email ${personalData.email}.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-surface/60 p-6 md:p-8"
    >
      <h3 className="text-lg font-medium text-fg">Send a message</h3>
      <p className="mt-1.5 text-sm text-muted">I usually reply within a couple of days.</p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm text-fg/90">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            placeholder="Your name"
            className={inputCls}
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-sm text-red-300">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm text-fg/90">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={100}
            placeholder="you@company.com"
            className={inputCls}
            value={values.email}
            onChange={update("email")}
            onBlur={() => values.email && setErrors(validate(values))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-sm text-red-300">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm text-fg/90">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={2000}
            placeholder="Tell me about the role or project."
            className={`${inputCls} resize-y`}
            value={values.message}
            onChange={update("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1.5 text-sm text-red-300">
              {errors.message}
            </p>
          )}
        </div>

        <button type="submit" className={`${buttonPrimary} w-full sm:w-auto`} disabled={isLoading}>
          {isLoading ? "Sending…" : "Send message"}
          {!isLoading && <FiSend size={15} aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}

export default ContactForm;
