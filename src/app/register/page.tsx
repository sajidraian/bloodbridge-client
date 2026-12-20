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
User,
MapPin,
Image as ImageIcon,
MapPinned,
} from "lucide-react";

const bloodGroups = [
"A+", "A-", "B+", "B-",
"AB+", "AB-", "O+", "O-",
];

export default function RegisterPage() {
const router = useRouter();
const [isLoading, setIsLoading] = useState(false);
const [showPassword, setShowPassword] = useState(false);

const [formData, setFormData] = useState({
name: "",
email: "",
password: "",
confirmPassword: "",
avatar: "",
district: "",
upazila: "",
bloodGroup: "",
});

const [error, setError] = useState("");
const [success, setSuccess] = useState("");

const handleChange = (
event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
const { name, value } = event.target;

setFormData((previous) => ({
  ...previous,
  [name]: value,
}));

};

const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
event.preventDefault();
setError("");
setSuccess("");
if (!formData.name.trim() || !formData.email.trim() || !formData.password || !formData.district.trim() || !formData.upazila.trim() || !formData.bloodGroup) {
  setError("Please complete all required fields.");
  return;
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
  setError("Please enter a valid email address.");
  return;
}
if (formData.password !== formData.confirmPassword) {
  setError("Passwords do not match.");
  return;
}
if (formData.password.length < 6) {
  setError("Password must contain at least 6 characters.");
  return;
}
if (formData.avatar.trim() && !/^https?:\/\/.+/i.test(formData.avatar)) {
  setError("Please enter a valid avatar URL.");
  return;
}
setIsLoading(true);
try {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const response = await fetch(apiUrl + "/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...formData, email: formData.email.trim().toLowerCase(), role: "donor" }),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || "Registration failed. Please try again.");
  setSuccess("Account created successfully. Redirecting you to sign in...");
  showToast("Account created successfully! Please sign in.", "success");
  window.setTimeout(() => router.push("/login"), 1200);
} catch (err) {
  const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
  setError(message);
  showToast(message, "error");
} finally {
  setIsLoading(false);
}
}

return (
<main className="ambient-glow flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-14 sm:py-20">
<div className="container-shell">
<div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl lg:grid-cols-2">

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
          <span className="text-2xl font-extrabold">BloodBridge</span>
        </Link>

        <div className="relative z-10 my-16">
          <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
            <Heart size={42} />
          </div>

          <h1 className="mb-5 text-4xl font-extrabold leading-tight">
            Become a
            <br />
            Lifesaver.
          </h1>

          <p className="max-w-sm leading-7 text-white/85">
            Create your BloodBridge account and become
            part of a caring community that connects
            blood donors with people in need.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
          <ShieldCheck size={28} />
          <div>
            <p className="font-bold">Join BloodBridge</p>
            <p className="text-sm text-white/75">
              Together, we can make a difference.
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
        {/* Mobile Logo */}
        <div className="mb-8 lg:hidden">
          <Link href="/" className="inline-flex items-center gap-2">
            <Droplets className="text-[var(--primary)]" size={30} />
            <span className="text-xl font-extrabold">
              Blood<span className="text-[var(--primary)]">Bridge</span>
            </span>
          </Link>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
            <Heart size={15} />
            Join Our Community
          </span>

          <h2 className="mb-3 text-3xl font-extrabold sm:text-4xl">
            Create Your Account
          </h2>

          <p className="text-sm leading-6 text-[var(--muted)]">
            Register today and become a part of the
            BloodBridge community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Full Name */}
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold">
              Full Name *
            </label>

            <div className="relative">
              <User
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[var(--primary)]"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold">
              Email Address *
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[var(--primary)]"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold">
              Password *
            </label>

            <div className="relative">
              <LockKeyhole
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[var(--primary)]"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--primary)]"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <p className="mt-2 text-xs text-[var(--muted)]">
              Minimum 6 characters.
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold">Confirm Password *</label>
            <div className="relative">
              <LockKeyhole size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input id="confirmPassword" name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Re-enter your password" value={formData.confirmPassword} onChange={handleChange} className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[var(--primary)]" required />
            </div>
          </div>

          {/* Avatar */}
          <div>
            <label htmlFor="avatar" className="mb-2 block text-sm font-semibold">
              Avatar URL (Optional)
            </label>

            <div className="relative">
              <ImageIcon
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <input
                id="avatar"
                name="avatar"
                type="url"
                placeholder="https://example.com/avatar.jpg"
                value={formData.avatar}
                onChange={handleChange}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[var(--primary)]"
              />
            </div>
          </div>

          {/* District and Upazila */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="district" className="mb-2 block text-sm font-semibold">
                District *
              </label>

              <div className="relative">
                <MapPin
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                />
                <input
                  id="district"
                  name="district"
                  type="text"
                  placeholder="Your district"
                  value={formData.district}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-3 text-sm outline-none transition focus:border-[var(--primary)]"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="upazila" className="mb-2 block text-sm font-semibold">
                Upazila *
              </label>

              <div className="relative">
                <MapPinned
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                />
                <input
                  id="upazila"
                  name="upazila"
                  type="text"
                  placeholder="Your upazila"
                  value={formData.upazila}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] py-3.5 pl-12 pr-3 text-sm outline-none transition focus:border-[var(--primary)]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Blood Group */}
          <div>
            <label htmlFor="bloodGroup" className="mb-2 block text-sm font-semibold">
              Blood Group *
            </label>

            <select
              id="bloodGroup"
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3.5 text-sm outline-none transition focus:border-[var(--primary)]"
              required
            >
              <option value="">Select your blood group</option>
              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-4 py-3 text-sm text-[var(--primary)]"
            >
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div
              role="status"
              className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-600"
            >
              {success}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="brand-gradient flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-bold text-white transition hover:opacity-90"
          >
            {isLoading ? "Creating Account..." : "Create Account"}
            {!isLoading && <ArrowRight size={19} />}
          </button>

          <p className="text-center text-xs leading-5 text-[var(--muted)]">
            By creating an account, you agree to provide accurate
            information and use BloodBridge responsibly.
          </p>
        </form>

        {/* Login Link */}
        <p className="mt-8 text-center text-sm text-[var(--muted)]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[var(--primary)] hover:underline"
          >
            Sign In
          </Link>
        </p>

        {/* Back to Home */}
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