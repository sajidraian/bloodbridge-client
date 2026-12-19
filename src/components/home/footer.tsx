"use client";

import Link from "next/link";
import {
  Heart,
  Droplets,
  ArrowUp,
} from "lucide-react";

function SocialIcon({ name }: { name: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true as const };
  if (name === "Instagram") return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.2"/></svg>;
  if (name === "LinkedIn") return <svg {...common}><path d="M5 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0 0-5ZM3 10h4v11H3zM10 10h3.8v1.5h.1A4.2 4.2 0 0 1 17.7 9c4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21h-4z"/></svg>;
  if (name === "Facebook") return <svg {...common}><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8z"/></svg>;
  return <svg {...common}><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.6l7.3-8.4L2.2 2h6.5l4.5 6.7zm-1.1 18h1.7L7.7 3.9H5.9z"/></svg>;
}

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "Find Donors", href: "/search" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/#contact" },
];

const supportLinks = [
  { label: "Become a Donor", href: "/register" },
  { label: "Login", href: "/login" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Funding", href: "/funding" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="container-shell py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-5 inline-flex items-center gap-2">
              <div className="brand-gradient flex h-11 w-11 items-center justify-center rounded-xl text-white">
                <Droplets size={25} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                Blood<span className="text-[var(--primary)]">Bridge</span>
              </span>
            </Link>

            <p className="mb-6 max-w-md text-sm leading-7 text-[var(--muted)]">
              BloodBridge connects blood donors with people
              in need. Our mission is to make finding blood
              easier through a caring and connected community.
            </p>

            <div className="flex items-center gap-3">
              {[
                { name: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X_URL },
                { name: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL },
                { name: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL },
                { name: "Facebook", href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL },
              ].map(({ name, href }) => (
                <a
                  key={name}
                  href={href || undefined}
                  target={href ? "_blank" : undefined}
                  rel={href ? "noopener noreferrer" : undefined}
                  aria-label={name}
                  aria-disabled={!href}
                  title={href ? name : `Set NEXT_PUBLIC_SOCIAL_${name.toUpperCase()}_URL to enable`}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition ${href ? "text-[var(--muted)] hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white" : "cursor-not-allowed text-[var(--muted)]/50"}`}
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--muted)] transition hover:text-[var(--primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Get Involved
            </h3>

            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--muted)] transition hover:text-[var(--primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-[var(--muted)]">
            © {new Date().getFullYear()} BloodBridge. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-sm text-[var(--muted)]">
            Made with
            <Heart
              size={15}
              className="fill-[var(--primary)] text-[var(--primary)]"
            />
            for humanity
          </p>

          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary)] transition hover:bg-[var(--primary)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            <ArrowUp size={19} />
          </button>
        </div>
      </div>
    </footer>
  );
}