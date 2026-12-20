/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { showToast } from "@/lib/toast";
import Link from "next/link";
import { ArrowLeft, Save, Pencil, X } from "lucide-react";
import LocationSelect from "@/components/LocationSelect";
import ProfileAvatar from "@/components/profile-avatar";
import AvatarUploader from "@/components/avatar-uploader";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
type Profile = { name: string; email: string; avatar?: string; bloodGroup: string; district: string; upazila: string };

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>({ name: "", email: "", avatar: "", bloodGroup: "", district: "", upazila: "" });
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [originalProfile, setOriginalProfile] = useState<Profile | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const storedToken = localStorage.getItem("bloodbridge_token") || sessionStorage.getItem("bloodbridge_token");
    if (!storedToken) { router.replace("/login"); return; }
    setToken(storedToken);
    fetch(`${API}/api/users/me`, { headers: { Authorization: `Bearer ${storedToken}` } })
      .then(async response => {
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || "Could not load profile.");
        const data = result.data;
        const loaded = { name: data.name || "", email: data.email || "", avatar: data.avatar || "", bloodGroup: data.bloodGroup || "", district: data.district || "", upazila: data.upazila || "" };
        setProfile(loaded);
        setOriginalProfile(loaded);
      })
      .catch(err => setError(err instanceof Error ? err.message : "Could not load profile."))
      .finally(() => setLoading(false));
  }, [router]);

  const submit = async (event: FormEvent) => {
    event.preventDefault(); setSaving(true); setError(""); setMessage("");
    try {
      const response = await fetch(`${API}/api/users/me`, { method: "PATCH", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ name: profile.name, avatar: profile.avatar || "", bloodGroup: profile.bloodGroup, district: profile.district, upazila: profile.upazila }) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Profile update failed.");

      const savedProfile: Profile = {
        name: result.data.name || profile.name,
        email: result.data.email || profile.email,
        avatar: result.data.avatar || "",
        bloodGroup: result.data.bloodGroup || profile.bloodGroup,
        district: result.data.district || profile.district,
        upazila: result.data.upazila || profile.upazila,
      };
      setProfile(savedProfile);
      setOriginalProfile(savedProfile);
      setIsEditing(false);
      setMessage("Profile updated successfully.");

      const storage = localStorage.getItem("bloodbridge_token") ? localStorage : sessionStorage;
      let cachedUser: Record<string, unknown> = {};
      try {
        cachedUser = JSON.parse(storage.getItem("bloodbridge_user") || "{}") as Record<string, unknown>;
      } catch {
        cachedUser = {};
      }
      storage.setItem("bloodbridge_user", JSON.stringify({ ...cachedUser, ...result.data }));
      window.dispatchEvent(new Event("bloodbridge-auth-change"));

      showToast("Your profile has been updated.", "success");
    } catch (err) { const message = err instanceof Error ? err.message : "Profile update failed."; setError(message); showToast(message, "error"); }
    finally { setSaving(false); }
  };

  const change = (key: keyof Profile, value: string) => setProfile(current => ({ ...current, [key]: value }));
  return <main className="min-h-screen bg-[var(--background)] px-3 py-6 text-[var(--foreground)] sm:px-5 sm:py-10 md:px-8"><div className="mx-auto max-w-3xl">
    <Link href="/dashboard" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--primary)]"><ArrowLeft size={17}/>Back to dashboard</Link>
    <div className="surface overflow-hidden"><div className="brand-gradient flex flex-wrap items-center justify-between gap-3 p-4 text-white sm:gap-4 sm:p-6 md:p-7"><ProfileAvatar src={profile.avatar} alt={profile.name ? `${profile.name}'s profile avatar` : "Profile avatar"} size={48} className="shrink-0 rounded-2xl bg-white/20 text-white"/><div className="min-w-0 flex-1"><h1 className="text-xl font-black sm:text-2xl">My Profile</h1><p className="text-sm text-white/80">Manage your BloodBridge account information</p></div><button type="button" onClick={() => { if (isEditing) { if (originalProfile) setProfile(originalProfile); setIsEditing(false); } else setIsEditing(true); }} disabled={avatarUploading} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-sm font-bold sm:w-auto">{isEditing ? <><X size={16}/>Cancel</> : <><Pencil size={16}/>Edit profile</>}</button></div>
    {loading ? <p className="p-8 text-[var(--muted)]">Loading profile…</p> : <form onSubmit={submit} className="grid gap-4 p-4 sm:grid-cols-2 sm:gap-5 sm:p-6 md:p-8">
      <label className="text-sm font-semibold">Full name<input required value={profile.name} disabled={!isEditing} onChange={e=>change("name",e.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-3 text-base outline-none focus:border-[var(--primary)] sm:px-4 sm:text-sm"/></label>
      <label className="text-sm font-semibold">Email address<input readOnly value={profile.email} className="mt-2 min-h-12 w-full cursor-not-allowed rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-3 text-base text-[var(--muted)] sm:px-4 sm:text-sm"/></label>
      <div className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Profile avatar</span><AvatarUploader value={profile.avatar || ""} onChange={url => change("avatar", url)} disabled={!isEditing} onUploadingChange={setAvatarUploading}/></div>
      <label className="text-sm font-semibold">Blood group<select required value={profile.bloodGroup} disabled={!isEditing} onChange={e=>change("bloodGroup",e.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-3 text-base sm:px-4 sm:text-sm">{groups.map(g=><option key={g}>{g}</option>)}</select></label>
      <div className="sm:col-span-2"><LocationSelect district={profile.district} upazila={profile.upazila} disabled={!isEditing} onDistrictChange={value=>setProfile(current=>({...current,district:value,upazila:""}))} onUpazilaChange={value=>change("upazila",value)} /></div>
      {error && <p role="alert" className="sm:col-span-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {message && <p role="status" className="sm:col-span-2 rounded-xl bg-green-50 p-3 text-sm text-green-700">{message}</p>}
      <div className="sm:col-span-2">{isEditing && <button disabled={saving || avatarUploading} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-bold text-white disabled:opacity-60 sm:w-auto"><Save size={18}/>{saving ? "Saving…" : "Save changes"}</button>}</div>
    </form>}</div>
  </div></main>;
}
