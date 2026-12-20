import Link from "next/link";
import { ArrowRight, ClipboardList, MapPin, HandHeart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Share a request",
    description:
      "Create a donation request with the blood group, location and schedule so the community can understand what is needed.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Find a connection",
    description:
      "Explore active requests or search donor profiles by blood group and location to discover a possible match.",
  },
  {
    number: "03",
    icon: HandHeart,
    title: "Coordinate support",
    description:
      "Respond to a request and follow its progress through the BloodBridge workspace.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[var(--primary-soft)] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--primary)]">
            A clear process
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
            How BloodBridge works
          </h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">
            A straightforward flow that helps people share a need, discover
            potential donors and keep requests organised.
          </p>
        </div>

        <div className="relative mt-10 grid gap-5 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[17%] right-[17%] top-10 hidden border-t border-dashed border-[var(--primary)]/25 md:block" />
          {steps.map(({ number, icon: Icon, title, description }) => (
            <article
              key={number}
              className="relative rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black tracking-[0.18em] text-[var(--primary)]">
                  STEP {number}
                </span>
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] shadow-sm">
                  <Icon size={22} />
                </span>
              </div>
              <h3 className="mt-6 text-xl font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/donation-requests"
            className="brand-gradient inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-md shadow-red-900/10"
          >
            Browse donation requests <ArrowRight size={16} />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-bold hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            Learn about BloodBridge
          </Link>
        </div>
      </div>
    </section>
  );
}
