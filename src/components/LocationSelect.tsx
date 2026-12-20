"use client";

import { districts, getUpazilas } from "@/data/bangladesh-locations";

type Props = {
  district: string;
  upazila: string;
  onDistrictChange: (value: string) => void;
  onUpazilaChange: (value: string) => void;
  districtName?: string;
  upazilaName?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
};

export default function LocationSelect({
  district, upazila, onDistrictChange, onUpazilaChange,
  districtName = "District", upazilaName = "Upazila",
  className = "", required = true, disabled = false,
}: Props) {
  const options = getUpazilas(district);
  const selectClass = "min-h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-3 text-base outline-none transition focus:border-[var(--primary)] sm:px-4 sm:text-sm";
  return (
    <div className={`grid gap-3 sm:grid-cols-2 sm:gap-4 ${className}`}>
      <label className="block text-sm font-semibold">
        {districtName}{required ? " *" : ""}
        <select required={required} value={district} onChange={(e) => {
          onDistrictChange(e.target.value);
          onUpazilaChange("");
        }} disabled={disabled} className={`mt-2 disabled:cursor-not-allowed disabled:opacity-60 ${selectClass}`}>
          <option value="">Select district</option>
          {districts.map((item) => <option key={item.id} value={item.name}>{item.name} ({item.bnName})</option>)}
        </select>
      </label>
      <label className="block text-sm font-semibold">
        {upazilaName}{required ? " *" : ""}
        <select required={required} disabled={disabled || !district} value={upazila} onChange={(e) => onUpazilaChange(e.target.value)} className={`mt-2 disabled:cursor-not-allowed disabled:opacity-60 ${selectClass}`}>
          <option value="">{district ? "Select upazila" : "Select district first"}</option>
          {options.map((item) => <option key={item.id} value={item.name}>{item.name} ({item.bnName})</option>)}
        </select>
      </label>
    </div>
  );
}
