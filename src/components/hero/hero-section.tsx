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
    <div className="mx-auto aspect-square w-full max-w-[590px] animate-pulse rounded-full bg-[radial-gradient(ellipse_at_center,rgba(193,43,58,0.13)_0%,rgba(193,43,58,0.045)_42%,transparent_72%)]" />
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
      <div className="pointer-events-none absolute -left-36 bottom-0 h-80 w-80 rounded-full bg-[var(--primary)]/[0.035] blur-3xl" />

      <div className="hero-shell relative">
        <div className="grid items-center gap-8 py-12 sm:gap-10 sm:py-16 xl:min-h-[calc(100svh-72px)] xl:grid-cols-[1.08fr_0.92fr] xl:gap-12 xl:py-12 2xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[11px] font-bold tracking-wide text-[var(--muted)] shadow-sm sm:px-4 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
              A COMMUNITY-LED BLOOD DONOR NETWORK
            </div>

            <h1 className="max-w-none text-[clamp(2.35rem,8.8vw,3.75rem)] font-black leading-[1.03] tracking-[-0.045em] sm:text-[clamp(3.2rem,7vw,4.35rem)] lg:text-[clamp(3.65rem,4.5vw,4.45rem)] xl:text-[clamp(3.25rem,3.8vw,4.15rem)] 2xl:text-[4.35rem]">
              <span className="block xl:whitespace-nowrap">When someone</span>
              <span className="block xl:whitespace-nowrap">
                needs <span className="brand-text-gradient">blood,</span>
              </span>
              <span className="brand-text-gradient block xl:whitespace-nowrap">
                every connection
              </span>
              <span className="brand-text-gradient block xl:whitespace-nowrap">
                counts.
              </span>
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-7 text-[var(--muted)] sm:mt-7 sm:text-lg sm:leading-8">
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

            <div className="mt-9 grid gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-3 lg:mt-8">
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

          {/* A larger, open visual stage; the 3D blood drop remains free of a card/frame. */}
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
            <div className="pointer-events-none absolute left-[1%] top-[18%] z-20 hidden max-w-[132px] lg:block">
              <span className="mb-3 block h-px w-8 bg-[var(--primary)]" />
              <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[var(--primary)]">
                01 / GIVE
              </p>
              <p className="mt-2 text-xl font-black leading-tight tracking-[-0.04em] text-[var(--foreground)]">
                A little help.
                <br />
                A lasting hope.
              </p>
            </div>
            <div className="pointer-events-none absolute bottom-[17%] right-0 z-20 hidden max-w-[148px] text-right lg:block">
              <span className="mb-3 ml-auto block h-px w-8 bg-[var(--primary)]" />
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--primary)]">
                EVERY DROP
              </p>
              <p className="mt-1 text-2xl font-black tracking-[-0.05em] text-[var(--foreground)]">
                Matters.
              </p>
              <p className="mt-1 text-[10px] leading-4 text-[var(--muted)]">
                One community. Countless ways to care.
              </p>
            </div>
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
