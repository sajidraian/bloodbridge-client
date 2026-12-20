"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Droplet,
  Menu,
  X,
  ArrowUpRight,
  HeartHandshake,
  LogOut,
  LayoutDashboard,
  Wallet,
} from "lucide-react";
import ThemeToggle from "./theme-toggle";
import ProfileAvatar from "./profile-avatar";
import { showToast } from "@/lib/toast";

type SessionUser = { name?: string; avatar?: string; role?: string };

const navigation = [
  { name: "Home", href: "/" },
  { name: "Donation Requests", href: "/donation-requests" },
  { name: "Find Donors", href: "/search" },
  { name: "About Us", href: "/about" },
];

export default function Navbar() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const syncUser = () => {
      const raw = localStorage.getItem("bloodbridge_token")
        ? localStorage.getItem("bloodbridge_user")
        : sessionStorage.getItem("bloodbridge_user");

      if (raw) {
        try {
          setUser(JSON.parse(raw) as SessionUser);
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    syncUser();
    window.addEventListener("bloodbridge-auth-change", syncUser);
    return () => window.removeEventListener("bloodbridge-auth-change", syncUser);
  }, []);

  const visibleNavigation = user
    ? [...navigation, { name: "Funding", href: "/funding" }]
    : navigation;

  const logout = () => {
    localStorage.removeItem("bloodbridge_token");
    localStorage.removeItem("bloodbridge_user");
    sessionStorage.removeItem("bloodbridge_token");
    sessionStorage.removeItem("bloodbridge_user");
    setUser(null);
    setMenu(false);
    setMobileOpen(false);
    showToast("You have been signed out successfully.", "success");
    router.push("/");
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--surface)]/95 shadow-sm shadow-slate-900/[0.02] backdrop-blur-xl"
    >
      <nav className="container-shell flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="brand-gradient flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg">
            <Droplet size={25} fill="white" />
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            Blood<span className="text-[var(--primary)]">Bridge</span>
            <small className="block text-[9px] font-semibold uppercase tracking-[.2em] text-[var(--muted)]">
              Every Drop Matters
            </small>
          </span>
        </Link>

        <div className="hidden items-center gap-1.5 2xl:flex">
          {visibleNavigation.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                className="rounded-full px-3.5 py-2.5 text-sm font-semibold text-[var(--muted)] transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
              >
                {item.name}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="hidden items-center gap-3 2xl:flex">
          <ThemeToggle />
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenu(!menu)}
                aria-expanded={menu}
                aria-label="Open account menu"
                className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 pr-3 shadow-sm hover:border-[var(--primary)]"
              >
                <ProfileAvatar
                  src={user.avatar}
                  alt="Your profile avatar"
                  size={32}
                  className="rounded-full bg-[var(--primary-soft)] text-[var(--primary)]"
                />
                <span className="max-w-28 truncate text-sm font-semibold">
                  {user.name || "Account"}
                </span>
              </button>

              {menu && (
                <div className="absolute right-0 mt-3 w-52 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
                  <Link
                    href="/dashboard"
                    onClick={() => setMenu(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-[var(--surface-secondary)]"
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setMenu(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-[var(--surface-secondary)]"
                  >
                    <ProfileAvatar
                      src={user.avatar}
                      alt=""
                      size={20}
                      className="rounded-full bg-[var(--primary-soft)] text-[var(--primary)]"
                    />
                    My Profile
                  </Link>
                  <Link
                    href="/funding"
                    onClick={() => setMenu(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-[var(--surface-secondary)]"
                  >
                    <Wallet size={16} />
                    Funding
                  </Link>
                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="rounded-full px-4 py-2.5 text-sm font-semibold">
                Log In
              </Link>
              <Link
                href="/register"
                className="brand-gradient inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-lg"
              >
                <HeartHandshake size={17} />
                Join as Donor
                <ArrowUpRight size={15} />
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 2xl:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)]"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] 2xl:hidden"
          >
            <div className="container-shell flex flex-col gap-1 py-4">
              {visibleNavigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-[var(--primary-soft)]"
                >
                  {item.name}
                </Link>
              ))}
              <div className="my-2 border-t border-[var(--border)]" />
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-semibold"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold"
                  >
                    <ProfileAvatar
                      src={user.avatar}
                      alt=""
                      size={28}
                      className="rounded-full bg-[var(--primary-soft)] text-[var(--primary)]"
                    />
                    My Profile
                  </Link>
                  <button
                    onClick={logout}
                    className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-600"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-semibold"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="brand-gradient rounded-xl px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Join as Donor
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
