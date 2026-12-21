import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Droplets,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about BloodBridge, our mission to connect blood donors with people who need support.",
};

const values = [
  {
    icon: HeartHandshake,
    title: "Community first",
    text: "We bring donors and people seeking blood support together through a caring community.",
  },
  {
    icon: ShieldCheck,
    title: "Trust and responsibility",
    text: "We encourage clear information, respectful communication, and responsible donor connections.",
  },
  {
    icon: Users,
    title: "Stronger together",
    text: "Every member can help make it easier for someone to find the support they need.",
  },
];

const platformFeatures = [
  {
    icon: MapPin,
    title: "Discover donors",
    text: "Explore public donor profiles by blood group and location.",
  },
  {
    icon: ClipboardList,
    title: "Coordinate requests",
    text: "Share donation needs and follow request progress.",
  },
  {
    icon: HeartHandshake,
    title: "Build connections",
    text: "Bring people together around a shared community purpose.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* Intro */}
      <section className="relative isolate overflow-hidden border-b border-[var(--border)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-glow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-8 h-96 w-96 rounded-full bg-[var(--primary)]/[0.055] blur-3xl"
        />
        <div className="container-shell relative py-16 sm:py-20 lg:py-24">
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.17em] text-[var(--primary)] shadow-sm backdrop-blur sm:text-xs">
              <Droplets size={15} />
              About BloodBridge
            </span>

            <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.55rem,6vw,4.75rem)] font-black leading-[1.04] tracking-[-0.05em]">
              <span className="block">Every drop matters.</span>
              <span className="mt-1 block brand-text-gradient">
                Every connection counts.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-sm leading-7 text-[var(--muted)] sm:mt-7 sm:text-lg sm:leading-8">
              BloodBridge is a community-focused platform designed to connect
              blood donors with people looking for blood support. We want to
              make the process of finding and offering help simpler, clearer,
              and more accessible.
            </p>

            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/register"
                className="brand-gradient inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/10 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Join our community
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/donation-requests"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-bold text-[var(--foreground)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                Explore requests
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-12 grid w-full max-w-4xl gap-3 border-t border-[var(--border)]/80 pt-7 text-left sm:grid-cols-3 sm:gap-5">
              {platformFeatures.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-3 px-1 sm:px-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Icon size={19} />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold">{title}</span>
                    <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">
                      {text}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="container-shell py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--primary)]">
              <span className="h-px w-7 bg-[var(--primary)]" />
              Who we are
            </span>
            <h2 className="mt-4 max-w-xl text-balance text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl">
              A bridge between people who can help and people who need help.
            </h2>
          </div>

          <div className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
            <p className="text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
              Finding a blood donor can be stressful, especially when time
              matters. BloodBridge brings donation requests and donor discovery
              into one accessible place, helping people share essential details
              and connect with potential donors.
            </p>
            <p className="text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
              Our platform supports donor registration, searchable donor
              information, donation request management, and community
              participation. It is designed to support connections—not replace
              medical advice, hospital services, or emergency care.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="container-shell py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--primary)]">
              What guides us
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Built around people
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">
              The principles behind a more connected and supportive donor
              community.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3 md:gap-5">
            {values.map(({ icon: Icon, title, text }, index) => (
              <article
                key={title}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition duration-200 hover:-translate-y-1 hover:border-[var(--primary)]/40 hover:shadow-xl hover:shadow-slate-900/[0.05] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)] transition group-hover:scale-105">
                    <Icon size={22} />
                  </span>
                  <span className="text-xs font-black tracking-[0.16em] text-[var(--muted)]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="container-shell py-16 sm:py-20 lg:py-24">
        <div className="surface relative mx-auto max-w-6xl overflow-hidden px-6 py-10 text-center sm:px-10 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[var(--primary)]/[0.08] blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <HeartHandshake size={23} />
            </span>
            <h2 className="mt-5 text-balance text-2xl font-black tracking-[-0.04em] sm:text-3xl">
              Be part of the connection.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              Join BloodBridge and help build a community where asking for
              support and offering help can start with one simple connection.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="brand-gradient inline-flex min-h-11 items-center justify-center rounded-xl px-6 py-3 text-sm font-bold text-white shadow-md shadow-red-900/10 transition hover:-translate-y-0.5"
              >
                Become a donor
              </Link>
              <Link
                href="/donation-requests"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-bold transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                Explore requests
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
