"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { showToast } from "@/lib/toast";
import { confirmAction } from "@/lib/confirm";
import ProfileAvatar from "@/components/profile-avatar";
import DonationTrendsChart, { type DonationTrends } from "@/components/dashboard/donation-trends-chart";
import { Activity, Droplets, HeartHandshake, LayoutDashboard, LogOut, PlusCircle, UserRound, Users, Wallet } from "lucide-react";

type User = { id?: string; name?: string; email?: string; role?: string; avatar?: string };
type Donation = { _id: string; recipientName: string; recipientDistrict: string; recipientUpazila: string; bloodGroup: string; donationDate: string; donationTime: string; status: string; donorName?: string; donorEmail?: string };
type Stats = { totalUsers: number; totalDonationRequests: number; pendingRequests: number; inProgressRequests: number; completedRequests: number; canceledRequests: number; totalFunding: number; totalDonors: number; totalVolunteers: number; currency: string };

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
function getSession() {
  const localToken = window.localStorage.getItem("bloodbridge_token");
  const token = localToken || window.sessionStorage.getItem("bloodbridge_token");
  const raw = localToken ? window.localStorage.getItem("bloodbridge_user") : window.sessionStorage.getItem("bloodbridge_user");
  let user: User | null = null;
  if (raw) {
    try {
      user = JSON.parse(raw) as User;
    } catch {
      window.localStorage.removeItem("bloodbridge_user");
      window.sessionStorage.removeItem("bloodbridge_user");
    }
  }
  return { token, user };
}

export default function DashboardPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [donationTrends, setDonationTrends] = useState<DonationTrends | null>(null);
  const [trendsLoading, setTrendsLoading] = useState(false);
  const [trendsError, setTrendsError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      const session = getSession();
      if (!session.token) { router.replace("/login"); return; }
      setUser(session.user);
      const headers = { Authorization: `Bearer ${session.token}` };
      try {
        const meResponse = await fetch(`${API}/api/auth/me`, { headers });
        if (!meResponse.ok) throw new Error("Your session has expired. Please sign in again.");
        const me = await meResponse.json();
        const currentUser = me.user ? { ...(session.user || {}), ...me.user } : session.user;
        if (currentUser) setUser(currentUser);
        if (currentUser?.role === "admin" || currentUser?.role === "volunteer") {
          const statsResponse = await fetch(`${API}/api/stats`, { headers });
          const statsResult = await statsResponse.json();
          if (!statsResponse.ok || !statsResult.success || !statsResult.data) {
            throw new Error(statsResult.message || "Unable to load dashboard statistics.");
          }
          setStats(statsResult.data);

          if (currentUser?.role === "admin") {
            setTrendsLoading(true);
            setTrendsError("");
            void (async () => {
              try {
                const trendsResponse = await fetch(`${API}/api/stats/donation-trends`, { headers });
                const trendsResult = await trendsResponse.json();
                if (!trendsResponse.ok || !trendsResult.success || !trendsResult.data) {
                  throw new Error(trendsResult.message || "Unable to load donation request trends.");
                }
                setDonationTrends(trendsResult.data as DonationTrends);
              } catch (trendError) {
                setTrendsError(
                  trendError instanceof Error
                    ? trendError.message
                    : "Unable to load donation request trends."
                );
              } finally {
                setTrendsLoading(false);
              }
            })();
          }
        } else {
          const requestResponse = await fetch(`${API}/api/donations/my`, { headers });
          if (requestResponse.ok) {
            const result = await requestResponse.json();
            if (result.success) setDonations(Array.isArray(result.data) ? result.data.slice(0, 3) : []);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load dashboard.");
      } finally { setLoading(false); }
    };
    void load();
  }, [router]);

  const updateRequestStatus = async (id: string, status: "done" | "canceled") => {
    const confirmed = await confirmAction({ title: status === "done" ? "Complete donation request?" : "Cancel donation request?", message: status === "done" ? "Please confirm that this donation request has been completed." : "Are you sure you want to cancel this donation request?", confirmText: status === "done" ? "Mark completed" : "Cancel request", danger: status === "canceled" });
    if (!confirmed) return;
    const token = window.localStorage.getItem("bloodbridge_token") || window.sessionStorage.getItem("bloodbridge_token");
    const response = await fetch(`${API}/api/donations/${id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ status }) });
    const result = await response.json();
    if (!response.ok || !result.success) { const message = result.message || "Unable to update request."; setError(message); showToast(message, "error"); return; }
    setDonations(current => current.map(item => item._id === id ? { ...item, status } : item));
    showToast(status === "done" ? "Donation request marked as completed." : "Donation request canceled.", "success");
  };
  const deleteRequest = async (id: string) => {
    const confirmed = await confirmAction({ title: "Delete donation request?", message: "This pending request will be permanently deleted. This action cannot be undone.", confirmText: "Delete request", danger: true });
    if (!confirmed) return;
    const token = window.localStorage.getItem("bloodbridge_token") || window.sessionStorage.getItem("bloodbridge_token");
    const response = await fetch(`${API}/api/donations/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    const result = await response.json();
    if (!response.ok || !result.success) { const message = result.message || "Unable to delete request."; setError(message); showToast(message, "error"); return; }
    setDonations(current => current.filter(item => item._id !== id));
    showToast("Donation request deleted successfully.", "success");
  };

  const logout = () => {
    window.localStorage.removeItem("bloodbridge_token");
    window.localStorage.removeItem("bloodbridge_user");
    window.sessionStorage.removeItem("bloodbridge_token");
    window.sessionStorage.removeItem("bloodbridge_user");
    showToast("You have been signed out successfully.", "success");
    router.replace("/login");
  };

  const isStaff = user?.role === "admin" || user?.role === "volunteer";
  const nav = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/profile", label: "My Profile", icon: UserRound },
    ...(!isStaff ? [{ href: "/dashboard/create-donation-request", label: "Create Request", icon: PlusCircle }, { href: "/dashboard/my-donation-requests", label: "My Requests", icon: Droplets }] : []),
    ...(user?.role === "admin" ? [{ href: "/dashboard/all-users", label: "All Users", icon: Users }] : []),
    ...(isStaff ? [{ href: "/dashboard/all-blood-donation-request", label: "Manage Requests", icon: Activity }] : []),
  ];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="flex min-h-[calc(100vh-72px)] w-full">
        <aside className="fixed bottom-0 left-0 top-[72px] z-40 hidden w-64 shrink-0 overflow-y-auto border-r border-[var(--border)] bg-[var(--surface)] px-5 py-7 shadow-[8px_0_30px_rgba(15,23,42,0.03)] xl:flex xl:flex-col">
          <Link href="/" className="mb-8 flex items-center gap-3 rounded-2xl px-3 py-3 transition hover:bg-[var(--surface-secondary)]"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]"><Droplets size={22}/></span><span className="min-w-0"><span className="block text-base font-extrabold tracking-tight">BloodBridge</span><span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">Every Drop Matters</span></span></Link>
          <div className="mb-4 border-t border-[var(--border)] pt-6"><p className="px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--muted)]">Workspace</p></div>
          <nav aria-label="Dashboard navigation" className="space-y-1.5">{nav.map(item => { const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href + "/")); return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-200 ${active ? "bg-[var(--primary-soft)] text-[var(--primary)] shadow-sm" : "text-[var(--muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)]"}`}>{item.href === "/dashboard/profile" ? <ProfileAvatar src={user?.avatar} alt="" size={20} className={`rounded-full ${active ? "bg-[var(--primary-soft)] text-[var(--primary)]" : "bg-[var(--surface-secondary)] text-[var(--muted)]"}`}/> : <item.icon size={18} className={active ? "text-[var(--primary)]" : "text-[var(--muted)] group-hover:text-[var(--foreground)]"}/> }{item.label}{active && <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[var(--primary)]"/>}</Link>; })}</nav>
          <div className="mt-auto border-t border-[var(--border)] pt-5"><button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-[var(--muted)] transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30"><LogOut size={18}/>Sign out</button></div>
        </aside>
        <section className="min-w-0 w-full flex-1 px-4 py-5 sm:px-6 sm:py-7 xl:ml-64 xl:px-8 2xl:px-10">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-7">
            <div><p className="text-sm font-semibold text-[var(--primary)]">BloodBridge Workspace</p><h1 className="mt-1 text-3xl font-black">Dashboard</h1></div>
            <div className="flex items-center gap-3">
              {user && <Link href="/dashboard/profile" className="hidden items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 transition hover:border-[var(--primary)] sm:flex">
                <ProfileAvatar src={user.avatar} alt="" size={34} className="rounded-full bg-[var(--primary-soft)] text-[var(--primary)]" />
                <span className="min-w-0 text-left">
                  <span className="block max-w-32 truncate text-xs font-extrabold">{user.name || "My account"}</span>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">{user.role || "Member"}</span>
                </span>
              </Link>}
              <Link href="/" className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold hover:border-[var(--primary)] hover:text-[var(--primary)]">Visit website</Link>
              <button onClick={logout} className="rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-white md:hidden">Sign out</button>
            </div>
          </header>
          <nav className="mb-6 flex gap-2 overflow-x-auto pb-2 xl:hidden">{nav.map(item => <Link key={item.href} href={item.href} className="shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold">{item.label}</Link>)}</nav>
          {user && (
            <section
              aria-label="User profile summary"
              className="surface mb-6 flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="flex min-w-0 items-center gap-4">
                <ProfileAvatar
                  src={user?.avatar}
                  alt={user?.name ? `${user.name} profile avatar` : "Your profile avatar"}
                  size={64}
                  className="shrink-0 rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]"
                />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--primary)]">
                    Account profile
                  </p>
                  <h2 className="mt-1 truncate text-lg font-black sm:text-xl">
                    {user?.name || "BloodBridge member"}
                  </h2>
                  <p className="mt-0.5 break-all text-sm text-[var(--muted)]">
                    {user?.email || "Account details"}
                  </p>
                  <span className="mt-2 inline-flex rounded-full bg-[var(--primary-soft)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[var(--primary)]">
                    {user?.role || "Member"}
                  </span>
                </div>
              </div>
              <Link
                href="/dashboard/profile"
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-5 py-3 text-sm font-bold text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                View profile
              </Link>
            </section>
          )}

          {loading ? <div className="surface p-8 text-[var(--muted)]">Loading your dashboard…</div> : error ? <div role="alert" className="rounded-2xl border border-red-300 bg-red-50 p-5 text-red-700">{error}</div> : <>
            <div className="mb-8 rounded-3xl bg-gradient-to-r from-red-700 to-rose-500 p-7 text-white shadow-lg sm:p-9">
              <p className="text-sm font-semibold text-white/80">{isStaff ? `${user?.role} control panel` : "Your donor space"}</p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">Welcome{user?.name ? `, ${user.name}` : " to BloodBridge"}!</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85">Thank you for being part of a community that connects blood donors with people who need support.</p>
              {!isStaff && <Link href="/dashboard/create-donation-request" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-red-700"><PlusCircle size={18}/>Create donation request</Link>}
            </div>
            {isStaff ? <> <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[{label:"Total users",value:stats?.totalUsers ?? 0,icon:Users},{label:"Donors",value:stats?.totalDonors ?? 0,icon:HeartHandshake},{label:"Donation requests",value:stats?.totalDonationRequests ?? 0,icon:Droplets},{label:"Total funding",value:`৳${(stats?.totalFunding ?? 0).toLocaleString()}`,icon:Wallet}].map(card => <div key={card.label} className="surface p-5"><card.icon className="mb-4 text-[var(--primary)]" size={24}/><p className="text-sm text-[var(--muted)]">{card.label}</p><p className="mt-1 text-2xl font-black">{card.value}</p></div>)}
            </div>
            {user?.role === "admin" && (
              <DonationTrendsChart
                data={donationTrends}
                loading={trendsLoading}
                error={trendsError}
              />
            )}
            <div className="surface mt-6 p-6">
              <h3 className="text-lg font-extrabold">Donation request overview</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">Current request status distribution</p>
              {[
                { label: "Pending", value: stats?.pendingRequests ?? 0, className: "bg-amber-500" },
                { label: "In progress", value: stats?.inProgressRequests ?? 0, className: "bg-blue-500" },
                { label: "Completed", value: stats?.completedRequests ?? 0, className: "bg-green-600" },
                { label: "Canceled", value: stats?.canceledRequests ?? 0, className: "bg-red-500" },
              ].map((item) => {
                const total = stats?.totalDonationRequests ?? 0;
                const width = total ? Math.min(100, (item.value / total) * 100) : 0;
                return <div key={item.label} className="mt-5">
                  <div className="mb-2 flex justify-between text-sm"><span className="font-semibold">{item.label}</span><span className="text-[var(--muted)]">{item.value}</span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface-secondary)]"><div className={`h-full rounded-full ${item.className}`} style={{ width: `${width}%` }} /></div>
                </div>;
              })}
            </div> </> : <div className="surface overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-5"><div><h3 className="text-lg font-extrabold">Recent donation requests</h3><p className="text-sm text-[var(--muted)]">Your latest requests</p></div><Link href="/dashboard/my-donation-requests" className="text-sm font-bold text-[var(--primary)]">View all</Link></div>
              {donations.length ? <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-[var(--surface-secondary)] text-[var(--muted)]"><tr><th className="p-4">Recipient</th><th className="p-4">Location</th><th className="p-4">Blood group</th><th className="p-4">Date</th><th className="p-4">Status</th><th className="p-4">Donor / Actions</th></tr></thead><tbody>{donations.map(item=><tr key={item._id} className="border-t border-[var(--border)]"><td className="p-4 font-semibold">{item.recipientName}</td><td className="p-4">{item.recipientUpazila}, {item.recipientDistrict}</td><td className="p-4 font-bold text-[var(--primary)]">{item.bloodGroup}</td><td className="p-4">{new Date(item.donationDate).toLocaleDateString()}</td><td className="p-4 capitalize">{item.status}</td><td className="p-4">{item.status === "inprogress" ? <div><p className="font-semibold">{item.donorName || "Donor accepted"}</p><p className="mt-2 flex gap-2"><button onClick={() => void updateRequestStatus(item._id, "done")} className="rounded-lg bg-green-600 px-2 py-1 text-xs font-bold text-white">Mark done</button><button onClick={() => void updateRequestStatus(item._id, "canceled")} className="rounded-lg bg-red-600 px-2 py-1 text-xs font-bold text-white">Cancel request</button></p></div> : item.status === "pending" ? <div className="flex gap-2"><Link href={`/dashboard/my-donation-requests/${item._id}/edit`} className="text-xs font-bold text-[var(--primary)]">Edit</Link><button onClick={() => void deleteRequest(item._id)} className="text-xs font-bold text-red-600">Delete</button></div> : "—"}</td></tr>)}</tbody></table></div> : <div className="p-10 text-center"><Droplets className="mx-auto mb-3 text-[var(--muted)]" size={32}/><p className="font-bold">No donation requests yet</p><p className="mt-1 text-sm text-[var(--muted)]">Create a request when someone needs blood support.</p><Link href="/dashboard/create-donation-request" className="mt-4 inline-flex rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-bold text-white">Create your first request</Link></div>}
            </div>}
            <div className="mt-6 grid gap-4 sm:grid-cols-2"><Link href="/dashboard/profile" className="surface flex items-center gap-4 p-5 hover:border-[var(--primary)]"><ProfileAvatar src={user?.avatar} alt="" size={28} className="rounded-full bg-[var(--primary-soft)] text-[var(--primary)]"/><div><p className="font-bold">My profile</p><p className="text-sm text-[var(--muted)]">View and update your account information</p></div></Link><Link href="/donation-requests" className="surface flex items-center gap-4 p-5 hover:border-[var(--primary)]"><Droplets className="text-[var(--primary)]"/><div><p className="font-bold">Browse donation requests</p><p className="text-sm text-[var(--muted)]">See people currently looking for donors</p></div></Link></div>
          </>}
        </section>
      </div>
    </main>
  );
}
