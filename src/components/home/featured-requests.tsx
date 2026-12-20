"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Heart,
  Droplets,
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type RequestItem = {
  _id: string;
  recipientName: string;
  bloodGroup: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  donationDate: string;
  donationTime: string;
};

function RequestSkeleton() {
  return (
    <div className="surface animate-pulse p-6">
      <div className="h-12 w-24 rounded-xl bg-[var(--surface-secondary)]" />
      <div className="mt-6 h-5 w-2/3 rounded bg-[var(--surface-secondary)]" />
      <div className="mt-4 h-4 w-1/2 rounded bg-[var(--surface-secondary)]" />
      <div className="mt-3 h-4 w-3/4 rounded bg-[var(--surface-secondary)]" />
      <div className="mt-8 h-11 rounded-xl bg-[var(--surface-secondary)]" />
    </div>
  );
}

export default function FeaturedRequests() {
  const [items, setItems] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch(API + "/api/donations", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load requests.");
        return response.json();
      })
      .then((result) => {
        if (!result.success) throw new Error("Could not load requests.");
        setItems((result.data || []).slice(0, 3));
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setHasError(true);
        setItems([]);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <section id="donation-requests" className="bg-[var(--background)] py-16 sm:py-20">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
            <Heart size={16} />
            Community requests
          </span>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            People who need a <span className="brand-text-gradient">connection</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--muted)] sm:text-lg">
            Browse recent pending requests and see where your support may be needed.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <RequestSkeleton key={index} />
            ))}
          </div>
        ) : items.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <motion.article
                key={item._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="surface flex h-full flex-col overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-secondary)]/65 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                      <Droplets size={22} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-[var(--muted)]">Blood group</span>
                      <span className="block text-xl font-black text-[var(--primary)]">{item.bloodGroup}</span>
                    </span>
                  </div>
                  <span className="rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                    Pending
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-extrabold">{item.recipientName}</h3>
                  <div className="mt-5 space-y-3 text-sm text-[var(--muted)]">
                    <p className="flex items-start gap-2.5">
                      <MapPin size={17} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                      <span>{item.recipientUpazila}, {item.recipientDistrict}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Heart size={17} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                      <span>{item.hospitalName || "Hospital details available in request"}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <CalendarDays size={17} className="shrink-0 text-[var(--primary)]" />
                      <span>{new Date(item.donationDate).toLocaleDateString()}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock3 size={17} className="shrink-0 text-[var(--primary)]" />
                      <span>{item.donationTime}</span>
                    </p>
                  </div>
                  <Link
                    href={`/donation-requests/${item._id}`}
                    className="brand-gradient mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
                  >
                    View request details <ArrowRight size={17} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="surface mx-auto max-w-2xl px-6 py-12 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <Droplets size={26} />
            </span>
            <h3 className="mt-4 text-lg font-extrabold">
              {hasError ? "Requests are temporarily unavailable" : "No pending requests right now"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {hasError
                ? "Please try again shortly or visit the requests page."
                : "New requests will appear here when someone in the community asks for support."}
            </p>
          </div>
        )}

        <div className="mt-9 text-center">
          <Link
            href="/donation-requests"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-bold hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            View all donation requests <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
