"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Droplet,
  Menu,
  X,
  ArrowUpRight,
  HeartHandshake,
} from "lucide-react";

import ThemeToggle from "./theme-toggle";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Donation Requests", href: "#donation-requests" },
  { name: "Find Donors", href: "#find-donors" },
  { name: "About Us", href: "#about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-xl"
    >
      <nav className="container-shell flex h-[76px] items-center justify-between gap-5">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <motion.div
            whileHover={{ rotate: -12, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="relative flex h-11 w-11 items-center justify-center rounded-2xl brand-gradient text-white shadow-lg shadow-red-500/20"
          >
            <Droplet size={25} fill="white" strokeWidth={1.5} />

            <motion.span
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 0, 0.4],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute inset-0 rounded-2xl border border-red-400"
            />
          </motion.div>

          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-[var(--foreground)]">
              Blood<span className="text-[var(--primary)]">Bridge</span>
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Every Drop Matters
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Link
                href={item.href}
                className="rounded-full px-4 py-2.5 text-sm font-medium text-[var(--muted)] transition-all duration-300 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
              >
                {item.name}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          <Link
            href="/login"
            className="rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
          >
            Log In
          </Link>

          <Link
            href="/register"
            className="group inline-flex items-center gap-2 rounded-full brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/30"
          >
            <HeartHandshake size={17} />
            Join as Donor

            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)]"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] md:hidden"
          >
            <div className="container-shell flex flex-col gap-2 py-5">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                >
                  {item.name}
                </Link>
              ))}

              <div className="my-2 border-t border-[var(--border)]" />

              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--primary-soft)]"
              >
                Log In
              </Link>

              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl brand-gradient px-4 py-3 text-sm font-semibold text-white"
              >
                <HeartHandshake size={18} />
                Join as Donor
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}