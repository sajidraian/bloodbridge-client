"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { showToast } from "@/lib/toast";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Droplets,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  Heart,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setIsLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(apiUrl + "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      const result = await response.json();
      if (!response.ok || !result.success || !result.token) {
        throw new Error(result.message || "Unable to sign in. Please try again.");
      }
      const storage = rememberMe ? window.localStorage : window.sessionStorage;
      const otherStorage = rememberMe ? window.sessionStorage : window.localStorage;
      otherStorage.removeItem("bloodbridge_token");
      otherStorage.removeItem("bloodbridge_user");
      storage.setItem("bloodbridge_token", result.token);
      storage.setItem("bloodbridge_user", JSON.stringify(result.data));
      window.dispatchEvent(new Event("bloodbridge-auth-change"));
      showToast("Welcome back! You are now signed in.", "success");
      router.push("/dashboard");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(message);
      showToast(message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="ambient-glow flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-14 sm:py-20">
      <div className="container-shell">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl lg:grid-cols-2">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="brand-gradient relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex"
          >
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20" />
            <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-white/20" />

            <Link href="/" className="relative z-10 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <Droplets size={28} />
              </div>

              <span className="text-2xl font-extrabold">
                BloodBridge
              </span>
            </Link>

            <div className="relative z-10 my-16">
              <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Heart size={42} />
              </div>

              <h1 className="mb-5 text-4xl font-extrabold leading-tight">
                Every Drop
                <br />
                Matters.
              </h1>

              <p className="max-w-sm leading-7 text-white/85">
                Join a community of caring people. Your
                contribution can help connect blood donors
                with those who need support.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <ShieldCheck size={28} />

              <div>
                <p className="font-bold">A Caring Community</p>
                <p className="text-sm text-white/75">
                  Connecting people through humanity.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-8 lg:hidden">
              <Link href="/" className="inline-flex items-center gap-2">
                <Droplets className="text-[var(--primary)]" size={30} />
                <span className="text-xl font-extrabold">
                  Blood<span className="text-[var(--primary)]">Bridge</span>
                </span>
              </Link>
            </div>

            <div className="mb-8">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
                <Heart size={15} />
                Welcome Back
              </span>

              <h2 className="mb-3 text-3xl font-extrabold sm:text-4xl">
                Sign In to Your Account
              </h2>

              <p className="text-sm leading-6 text-[var(--muted)]">
                Welcome back! Enter your details to continue
                your BloodBridge journey.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[var(--primary)]"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-semibold"
                  >
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-[var(--primary)] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[var(--primary)]"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--primary)]"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--muted)]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 accent-[var(--primary)]"
                />
                Remember me
              </label>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-4 py-3 text-sm text-[var(--primary)]"
                >
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="brand-gradient flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-bold text-white transition hover:opacity-90"
              >
                {isLoading ? "Signing In..." : "Sign In"}
                {!isLoading && <ArrowRight size={19} />}
              </button>
            </form>

            {/* Register Link */}
            <p className="mt-8 text-center text-sm text-[var(--muted)]">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-bold text-[var(--primary)] hover:underline"
              >
                Create an Account
              </Link>
            </p>

            <div className="mt-8 border-t border-[var(--border)] pt-6 text-center">
              <Link
                href="/"
                className="text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--primary)]"
              >
                ← Back to Homepage
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}