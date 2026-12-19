"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  
  MessageCircle,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "Support email to be configured",
    description: "Send us your questions anytime.",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: process.env.NEXT_PUBLIC_CONTACT_PHONE || "Contact number to be configured",
    description: "Our support team is here to help.",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Bangladesh",
    description: "Connecting blood donors nationwide.",
  },
];

export default function ContactSection() {
  const [sending, setSending] = useState(false);
  const [contactMessage, setContactMessage] = useState("");
  return (
    <section
      id="contact"
      className="py-20 sm:py-24"
    >
      <div className="container-shell">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
            <MessageCircle size={16} />
            Get In Touch
          </span>

          <h2 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            We Are Here To{" "}
            <span className="brand-text-gradient">
              Help You
            </span>
          </h2>

          <p className="text-base leading-7 text-[var(--muted)] sm:text-lg">
            Have questions or suggestions? Reach out to our
            team. Together, we can make blood donation easier
            and more accessible.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact Information */}
          <div className="space-y-5 lg:col-span-2">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="surface flex items-start gap-4 p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="mb-1 font-bold">
                      {item.title}
                    </h3>

                    <p className="mb-1 break-words text-sm font-semibold text-[var(--primary)]">
                      {item.value}
                    </p>

                    <p className="text-sm text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="surface p-6 sm:p-8 lg:col-span-3"
          >
            <h3 className="mb-2 text-2xl font-bold">
              Send Us a Message
            </h3>

            <p className="mb-7 text-sm leading-6 text-[var(--muted)]">
              Fill out the form below and let us know how we
              can help.
            </p>

            <form
              onSubmit={async (event) => {
                event.preventDefault();
                setSending(true);
                setContactMessage("");
                const form = event.currentTarget;
                const values = Object.fromEntries(new FormData(form).entries());
                try {
                  const response = await fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000") + "/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(values),
                  });
                  const result = await response.json();
                  if (!response.ok || !result.success) throw new Error(result.message || "Message could not be sent.");
                  setContactMessage(result.message);
                  form.reset();
                } catch (error) {
                  setContactMessage(error instanceof Error ? error.message : "Message could not be sent.");
                } finally {
                  setSending(false);
                }
              }}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3 text-sm outline-none transition focus:border-[var(--primary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3 text-sm outline-none transition focus:border-[var(--primary)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What is this message about?"
                  required
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3 text-sm outline-none transition focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3 text-sm outline-none transition focus:border-[var(--primary)]"
                />
              </div>

              {contactMessage && <p role="status" className="rounded-xl bg-[var(--primary-soft)] p-3 text-sm text-[var(--primary)]">{contactMessage}</p>}

              <button
                type="submit"
                disabled={sending}
                className="flex w-full items-center justify-center gap-2 rounded-xl brand-gradient px-6 py-3.5 font-bold text-white transition hover:opacity-90 sm:w-auto"
              >
                {sending ? "Sending..." : "Send Message"}
                {!sending && <Send size={18} />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}