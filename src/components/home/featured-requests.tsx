"use client";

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

const donationRequests = [
  {
    id: 1,
    recipient: "Rahim Ahmed",
    bloodGroup: "A+",
    district: "Barishal",
    upazila: "Barishal Sadar",
    hospital: "Sher-e-Bangla Medical College Hospital",
    date: "25 December 2026",
    time: "10:00 AM",
    urgency: "Urgent",
  },
  {
    id: 2,
    recipient: "Nusrat Jahan",
    bloodGroup: "O-",
    district: "Dhaka",
    upazila: "Dhanmondi",
    hospital: "Square Hospital",
    date: "26 December 2026",
    time: "02:30 PM",
    urgency: "Critical",
  },
  {
    id: 3,
    recipient: "Tanvir Hasan",
    bloodGroup: "B+",
    district: "Chattogram",
    upazila: "Panchlaish",
    hospital: "Chittagong Medical College Hospital",
    date: "27 December 2026",
    time: "09:00 AM",
    urgency: "Normal",
  },
];

const urgencyStyles: Record<string, string> = {
  Urgent: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
  Critical: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  Normal: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
};

export default function FeaturedRequests() {
  return (
    <section
      id="donation-requests"
      className="ambient-glow py-20 sm:py-24"
    >
      <div className="container-shell">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
            <Heart size={16} />
            Make a Difference Today
          </span>

          <h2 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Featured Donation{" "}
            <span className="brand-text-gradient">
              Requests
            </span>
          </h2>

          <p className="text-base leading-7 text-[var(--muted)] sm:text-lg">
            Someone nearby may need your help. Explore recent
            blood donation requests and become a reason for hope.
          </p>
        </motion.div>

        {/* Donation Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {donationRequests.map((request, index) => (
            <motion.article
              key={request.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -7 }}
              className="surface flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Droplets size={23} />
                  </div>

                  <div>
                    <p className="text-xs text-[var(--muted)]">
                      Blood Group
                    </p>
                    <h3 className="text-xl font-extrabold text-[var(--primary)]">
                      {request.bloodGroup}
                    </h3>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${urgencyStyles[request.urgency]}`}
                >
                  {request.urgency}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-4 text-xl font-bold">
                  {request.recipient}
                </h3>

                <div className="mb-3 flex items-start gap-3 text-sm text-[var(--muted)]">
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-[var(--primary)]"
                  />
                  <span>
                    {request.upazila}, {request.district}
                  </span>
                </div>

                <div className="mb-3 flex items-start gap-3 text-sm text-[var(--muted)]">
                  <Heart
                    size={18}
                    className="mt-0.5 shrink-0 text-[var(--primary)]"
                  />
                  <span>{request.hospital}</span>
                </div>

                <div className="mb-3 flex items-center gap-3 text-sm text-[var(--muted)]">
                  <CalendarDays
                    size={18}
                    className="shrink-0 text-[var(--primary)]"
                  />
                  <span>{request.date}</span>
                </div>

                <div className="mb-6 flex items-center gap-3 text-sm text-[var(--muted)]">
                  <Clock3
                    size={18}
                    className="shrink-0 text-[var(--primary)]"
                  />
                  <span>{request.time}</span>
                </div>

                {/* View Details */}
                <Link
                  href="/donation-requests"
                  className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl brand-gradient px-5 py-3 font-semibold text-white transition-all duration-300 hover:opacity-90"
                >
                  View Details
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/donation-requests"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[var(--primary)] px-7 py-3 font-bold text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-white"
          >
            View All Requests
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}