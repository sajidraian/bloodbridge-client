import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Droplets, HeartHandshake, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about BloodBridge, our mission to connect blood donors with people who need support.",
};

const values = [
  { icon: HeartHandshake, title: "Community first", text: "We bring donors and people seeking blood support together through a caring community." },
  { icon: ShieldCheck, title: "Trust and responsibility", text: "We encourage clear information, respectful communication, and responsible donor connections." },
  { icon: Users, title: "Stronger together", text: "Every member can help make it easier for someone to find the support they need." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="absolute inset-0 ambient-glow" />
        <div className="container-shell relative py-16 text-center sm:py-24 lg:py-28">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--primary)] shadow-sm">
            <Droplets size={15} /> About BloodBridge
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] font-black leading-[1.04] tracking-[-0.045em]">
            <span className="block">Every drop matters.</span>
            <span className="mt-1 block text-[var(--primary)]">Every connection counts.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:mt-7 sm:text-lg sm:leading-8">
            BloodBridge is a community-focused platform designed to connect blood donors with people looking for blood support. We want to make the process of finding and offering help simpler, clearer, and more accessible.
          </p>
          <Link href="/register" className="brand-gradient mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/10 transition hover:-translate-y-0.5 hover:shadow-xl">
            Join our community <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="container-shell py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--primary)]">Who we are</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">A bridge between people who can help and people who need help.</h2></div>
          <div className="space-y-5 text-base leading-8 text-[var(--muted)]"><p>Finding a blood donor can be stressful, especially when time matters. BloodBridge brings donation requests and donor discovery into one accessible place, helping people share essential details and connect with potential donors.</p><p>Our platform supports donor registration, searchable donor information, donation request management, and community participation. It is designed to support connections—not replace medical advice, hospital services, or emergency care.</p></div>
        </div>
      </section>
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="container-shell py-16 sm:py-20"><p className="text-center text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--primary)]">What guides us</p><h2 className="mt-3 text-center text-3xl font-black">Our values</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{values.map(({icon:Icon,title,text})=><article key={title} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]"><Icon size={23}/></span><h3 className="mt-5 text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-7 text-[var(--muted)]">{text}</p></article>)}</div></div>
      </section>
      <section className="container-shell py-16 text-center sm:py-20"><h2 className="text-3xl font-black">Be part of the connection.</h2><p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--muted)]">Join BloodBridge and help build a community where asking for support and offering help can start with one simple connection.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/register" className="brand-gradient rounded-xl px-6 py-3 text-sm font-bold text-white">Become a donor</Link><Link href="/donation-requests" className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-bold">Explore requests</Link></div></section>
    </main>
  );
}