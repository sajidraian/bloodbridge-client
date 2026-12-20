"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Search,
  HeartHandshake,
  MapPin,
  Activity,
  Droplet,
  ShieldCheck,
} from "lucide-react";

const BloodDropScene = dynamic(() => import("./blood-drop-scene"), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] w-full animate-pulse rounded-3xl bg-[var(--primary-soft)] sm:h-[390px]" />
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

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[590px]"
          >
            <div className="absolute inset-8 rounded-full bg-[var(--primary)]/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-2xl shadow-slate-900/5 sm:p-5">
              <div className="flex items-center justify-between border-b border-[var(--border)] px-3 pb-4 pt-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Droplet size={20} fill="currentColor" />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold">BloodBridge</span>
                    <span className="block text-xs text-[var(--muted)]">Every drop matters</span>
                  </span>
                </div>
                <span className="rounded-full bg-green-500/10 px-3 py-1.5 text-[11px] font-bold text-green-700 dark:text-green-400">
                  Community connection
                </span>
              </div>

              <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[390px]">
                <div className="absolute h-[82%] w-[82%] rounded-full border border-dashed border-[var(--primary)]/15" />
                <div className="absolute h-[64%] w-[64%] rounded-full border border-[var(--primary)]/10" />
                <div className="relative z-10 w-full">
                  <BloodDropScene />
                </div>
                <div className="absolute bottom-4 left-3 right-3 z-20 grid grid-cols-2 gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-3 shadow-lg backdrop-blur">
                    <div className="flex items-center gap-2 text-[var(--primary)]">
                      <Search size={16} />
                      <span className="text-xs font-extrabold">Find donors</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-[var(--muted)]">Search with blood group and location.</p>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-3 shadow-lg backdrop-blur">
                    <div className="flex items-center gap-2 text-[var(--primary)]">
                      <HeartHandshake size={16} />
                      <span className="text-xs font-extrabold">Offer support</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-[var(--muted)]">Respond to requests and coordinate help.</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-[var(--muted)]">
              A digital bridge for local communities across Bangladesh.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
