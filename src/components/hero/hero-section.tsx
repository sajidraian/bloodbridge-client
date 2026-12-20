"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Search,
  MapPin,
  Activity,
  ShieldCheck,
} from "lucide-react";

const BloodDropScene = dynamic(() => import("./blood-drop-scene"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto aspect-square w-full max-w-[540px] animate-pulse rounded-full bg-[radial-gradient(ellipse_at_center,rgba(193,43,58,0.13)_0%,rgba(193,43,58,0.045)_42%,transparent_72%)]" />
  ),
});

const highlights = [
  {
    icon: MapPin,
    title: "Search by location",
    description: "Find active donor profiles by blood group and area.",
  },
  {
    icon: Activity,
    title: "Clear request tracking",
    description: "Follow each request from pending to completion.",
  },
  {
    icon: ShieldCheck,
    title: "Role-aware workspace",
    description: "Purposeful tools for donors, volunteers and admins.",
  },
];

export default function HeroSection() {
  return (
    <section className="ambient-glow relative isolate overflow-hidden">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full border border-[var(--primary)]/10" />
      <div className="pointer-events-none absolute -right-10 top-24 h-56 w-56 rounded-full border border-[var(--primary)]/10" />

      <div className="container-shell relative">
        <div className="grid items-center gap-10 py-14 sm:py-20 lg:min-h-[650px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold tracking-wide text-[var(--muted)] shadow-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
              A COMMUNITY-LED BLOOD DONOR NETWORK
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.65rem] xl:text-6xl">
              When someone needs blood,{" "}
              <span className="brand-text-gradient">every connection counts.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              BloodBridge brings people who need blood closer to people willing
              to help. Discover active requests, find donors by location and
              coordinate support through one simple platform.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/search"
                className="brand-gradient group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/10 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Search size={18} />
                Find blood donors
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/donation-requests"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-bold text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                Explore requests
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <Link href="/register" className="font-bold text-[var(--primary)] hover:underline">
                Become a donor
              </Link>
              <span className="text-[var(--muted)]">A simple way to offer support in your community.</span>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[var(--border)] pt-7 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, title, description }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">{title}</span>
                    <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{description}</span>
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* The 3D blood drop intentionally floats on the page with no card or frame. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto flex w-full max-w-[590px] items-center justify-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7%] rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(193,43,58,0.16) 0%, rgba(193,43,58,0.055) 42%, transparent 72%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--primary)]/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[91%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--primary)]/10"
            />
            <div className="relative z-10 w-full">
              <BloodDropScene />
            </div>
            <motion.p
              animate={{ opacity: [0.55, 0.9, 0.55] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[2%] left-1/2 z-20 w-full -translate-x-1/2 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--muted)] sm:text-xs"
            >
              One drop · One connection · One community
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
