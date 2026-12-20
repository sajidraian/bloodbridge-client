"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import ProfileAvatar from "@/components/profile-avatar";
import { ArrowLeft, Download, MapPin, Search } from "lucide-react";
import LocationSelect from "@/components/LocationSelect";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

type Donor = {
  _id: string;
  name: string;
  avatar?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
};

export default function SearchDonors() {
  const [filters, setFilters] = useState({
    bloodGroup: "",
    district: "",
    upazila: "",
  });
  const [rows, setRows] = useState<Donor[]>([]);
  const [searched, setSearched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");

    const query = new URLSearchParams(
      Object.entries(filters).filter(([, value]) => value.trim())
    );

    try {
      const response = await fetch(`${API}/api/users/search?${query.toString()}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Search failed. Please try again.");
      }

      setRows(Array.isArray(result.data) ? result.data : []);
      setSearched(true);
    } catch (searchError) {
      setError(searchError instanceof Error ? searchError.message : "Search failed.");
    } finally {
      setBusy(false);
    }
  };

  const downloadPdf = () => {
    if (rows.length === 0) return;

    // The browser's print engine converts this print-only HTML report into a PDF.
    // In the print dialog, choose "Save as PDF" to download the file.
    window.print();
  };

  const input =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3";

  const filterSummary = [
    `Blood group: ${filters.bloodGroup || "Any"}`,
    `District: ${filters.district || "All"}`,
    `Upazila: ${filters.upazila || "All"}`,
  ].join("  ·  ");

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-12 text-[var(--foreground)] sm:px-8 print:bg-white print:px-0 print:py-0">
      <div className="mx-auto max-w-[1440px] print:max-w-none">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)]"
        >
          <ArrowLeft size={17} />
          Home
        </Link>

        <div className="mb-8 text-center">
          <span className="rounded-full bg-[var(--primary-soft)] px-4 py-2 text-xs font-bold uppercase text-[var(--primary)]">
            Donor finder
          </span>
          <h1 className="mt-5 text-4xl font-black">Find Blood Donors</h1>
          <p className="mt-2 text-[var(--muted)]">
            Search active donors by blood group and location.
          </p>
        </div>

        <form onSubmit={submit} className="surface grid gap-4 p-6 sm:grid-cols-3">
          <label className="text-sm font-bold">
            Blood group
            <select
              value={filters.bloodGroup}
              onChange={(event) =>
                setFilters({ ...filters, bloodGroup: event.target.value })
              }
              className={input}
            >
              <option value="">Any blood group</option>
              {groups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </label>

          <div className="sm:col-span-2">
            <LocationSelect
              required={false}
              district={filters.district}
              upazila={filters.upazila}
              onDistrictChange={(value) =>
                setFilters((current) => ({ ...current, district: value, upazila: "" }))
              }
              onUpazilaChange={(value) =>
                setFilters((current) => ({ ...current, upazila: value }))
              }
            />
          </div>

          <button
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-bold text-white disabled:opacity-60 sm:col-span-3"
          >
            <Search size={18} />
            {busy ? "Searching…" : "Search donors"}
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">
            {error}
          </p>
        )}

        {searched && (
          <section className="mt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold">
                  {rows.length} donor{rows.length === 1 ? "" : "s"} found
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Opens the print dialog; choose “Save as PDF” to download the results.
                </p>
              </div>

              {rows.length > 0 && (
                <button
                  type="button"
                  onClick={downloadPdf}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--foreground)] shadow-sm transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  <Download size={17} />
                  Download as PDF
                </button>
              )}
            </div>

            {rows.length ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {rows.map((donor) => (
                  <article
                    key={donor._id}
                    className="surface flex items-center gap-4 p-5"
                  >
                    <ProfileAvatar
                      src={donor.avatar}
                      alt={`${donor.name} profile avatar`}
                      size={56}
                      className="rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]"
                    />
                    <div className="min-w-0">
                      <h3 className="font-extrabold">{donor.name}</h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        <MapPin size={13} className="mr-1 inline" />
                        {donor.upazila}, {donor.district}
                      </p>
                      <span className="mt-2 inline-block rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-black text-[var(--primary)]">
                        {donor.bloodGroup}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="surface p-8 text-center text-[var(--muted)]">
                No matching active donors. Try another location or blood group.
              </p>
            )}
          </section>
        )}
      </div>

      {searched && rows.length > 0 && (
        <section id="donor-pdf-report" aria-label="Donor search PDF report">
          <header className="mb-7 border-b-2 border-red-700 pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-700">
              BloodBridge · Every Drop Matters
            </p>
            <h1 className="mt-2 text-3xl font-black text-gray-950">
              Donor Search Results
            </h1>
            <p className="mt-2 text-sm text-gray-600">{filterSummary}</p>
            <p className="mt-1 text-xs text-gray-500">
              Generated: {new Date().toLocaleString("en-BD")}
            </p>
          </header>

          <div className="mb-4 flex items-center justify-between text-sm text-gray-700">
            <span className="font-semibold">Active donor matches</span>
            <span className="font-bold">{rows.length} donor{rows.length === 1 ? "" : "s"}</span>
          </div>

          <table className="w-full border-collapse text-left text-sm text-gray-900">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-3 py-3">#</th>
                <th className="border border-gray-300 px-3 py-3">Donor name</th>
                <th className="border border-gray-300 px-3 py-3">Blood group</th>
                <th className="border border-gray-300 px-3 py-3">Upazila</th>
                <th className="border border-gray-300 px-3 py-3">District</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((donor, index) => (
                <tr key={donor._id}>
                  <td className="border border-gray-300 px-3 py-2.5">{index + 1}</td>
                  <td className="border border-gray-300 px-3 py-2.5 font-semibold">
                    {donor.name}
                  </td>
                  <td className="border border-gray-300 px-3 py-2.5 font-bold text-red-700">
                    {donor.bloodGroup}
                  </td>
                  <td className="border border-gray-300 px-3 py-2.5">{donor.upazila}</td>
                  <td className="border border-gray-300 px-3 py-2.5">{donor.district}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-7 border-t border-gray-300 pt-3 text-xs text-gray-500">
            BloodBridge donor directory · Please verify donor availability before making arrangements.
          </p>
        </section>
      )}

      <style jsx global>{`
        #donor-pdf-report {
          display: none;
        }

        @media print {
          @page {
            size: A4 portrait;
            margin: 14mm;
          }

          body * {
            visibility: hidden !important;
          }

          #donor-pdf-report,
          #donor-pdf-report * {
            visibility: visible !important;
          }

          #donor-pdf-report {
            display: block !important;
            position: absolute !important;
            inset: 0 auto auto 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #fff !important;
            color: #111827 !important;
            font-family: Arial, sans-serif !important;
          }

          #donor-pdf-report thead {
            display: table-header-group;
          }

          #donor-pdf-report tr {
            break-inside: avoid;
          }
        }
      `}</style>
    </main>
  );
}
