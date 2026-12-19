"use client";

import Link from "next/link";
import {
  Heart,
  Droplets,
  Instagram,
  Linkedin,
  Facebook,
  ArrowUp,
} from "lucide-react";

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
                { name: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X_URL, icon: "X" },
                { name: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL, Icon: Instagram },
                { name: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL, Icon: Linkedin },
                { name: "Facebook", href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL, Icon: Facebook },
              ].map(({ name, href, Icon, icon }) => (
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
                  {Icon ? <Icon size={18} /> : <span className="text-sm font-black">{icon}</span>}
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