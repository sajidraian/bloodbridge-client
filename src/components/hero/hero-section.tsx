"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import {
ArrowRight,
Search,
HeartHandshake,
ShieldCheck,
Droplet,
Activity,
} from "lucide-react";

const BloodDropScene = dynamic(
() => import("./blood-drop-scene"),
{
ssr: false,
loading: () => (
<div className="h-[360px] w-full animate-pulse rounded-3xl bg-[var(--primary-soft)] sm:h-[440px] lg:h-[540px]" />
),
}
);

const features = [
{
icon: HeartHandshake,
title: "Community Driven",
description: "People helping people through blood donation.",
},
{
icon: ShieldCheck,
title: "Easy Connections",
description: "Find a suitable donor through a simple search.",
},
{
icon: Activity,
title: "Every Drop Matters",
description: "One meaningful connection can make a difference.",
},
];

export default function HeroSection() {
return (
<section className="ambient-glow relative isolate overflow-hidden">
<div className="container-shell">
<div className="grid min-h-[680px] items-center gap-8 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
<motion.div
initial={{ opacity: 0, x: -35 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8, ease: "easeOut" }}
className="relative z-10"
>
<div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 shadow-sm">
<span className="relative flex h-2.5 w-2.5">
<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-50" />
<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
</span>

          <span className="text-xs font-semibold tracking-wide text-[var(--muted)] sm:text-sm">
            CONNECTING PEOPLE. SAVING LIVES.
          </span>
        </div>

        <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight text-[var(--foreground)] sm:text-6xl xl:text-7xl">
          A Little Blood.
          <br />
          <span className="brand-text-gradient">
            A Lifetime
          </span>
          <br />
          of Hope.
        </h1>

        <p className="mt-7 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          Every drop tells a story. BloodBridge brings donors and
          people in need closer together, making it easier to
          connect, contribute, and make a meaningful difference.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="#register"
            className="group inline-flex items-center justify-center gap-3 rounded-full brand-gradient px-7 py-4 text-sm font-bold text-white shadow-xl shadow-red-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-red-500/30"
          >
            <HeartHandshake size={19} />
            Become a Donor
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="#find-donors"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-7 py-4 text-sm font-bold text-[var(--foreground)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            <Search size={18} />
            Find Blood Donors
          </Link>
        </div>

        <div className="mt-12 grid gap-5 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.35 + index * 0.15,
                }}
                className="flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                  <Icon size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[var(--foreground)]">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85, x: 30 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="relative mx-auto flex w-full max-w-[620px] items-center justify-center"
      >
        <div className="absolute h-[300px] w-[300px] rounded-full bg-red-500/10 blur-[90px] sm:h-[420px] sm:w-[420px]" />

        <div className="absolute h-[280px] w-[280px] rounded-full border border-dashed border-[var(--primary)]/20 sm:h-[400px] sm:w-[400px]" />

        <div className="absolute h-[220px] w-[220px] rounded-full border border-[var(--primary)]/15 sm:h-[320px] sm:w-[320px]" />

        <div className="relative z-10 w-full">
          <BloodDropScene />
        </div>

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0 top-[18%] z-20 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-4 shadow-xl backdrop-blur-md sm:block"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <Droplet size={21} fill="currentColor" />
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--foreground)]">
                Every Drop
              </p>
              <p className="text-xs text-[var(--muted)]">
                Matters.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[17%] right-0 z-20 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-4 shadow-xl backdrop-blur-md sm:block"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10 text-green-500">
              <HeartHandshake size={21} />
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--foreground)]">
                Share Hope
              </p>
              <p className="text-xs text-[var(--muted)]">
                Be someone&apos;s hero.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </div>
</section>

);
}