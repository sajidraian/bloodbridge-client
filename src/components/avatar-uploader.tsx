"use client";

import { useRef, useState } from "react";
import { ImagePlus, LoaderCircle, UploadCloud } from "lucide-react";
import ProfileAvatar from "./profile-avatar";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

type AvatarUploaderProps = {
  value?: string;
  onChange: (url: string) => void;
  disabled?: boolean;
  onUploadingChange?: (uploading: boolean) => void;
};

const readFileAsBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Could not read the selected image."));
        return;
      }
      const separator = reader.result.indexOf(",");
      resolve(separator >= 0 ? reader.result.slice(separator + 1) : reader.result);
    };
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });

export default function AvatarUploader({
  value = "",
  onChange,
  disabled = false,
  onUploadingChange,
}: AvatarUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setPreview("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Choose a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    setUploading(true);
    onUploadingChange?.(true);
    setPreview(URL.createObjectURL(file));

    try {
      const image = await readFileAsBase64(file);
      const response = await fetch(`${API}/api/users/avatar/upload`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image, mimeType: file.type }),
      });
      const result = await response.json();

      if (!response.ok || !result.success || !result.data?.url) {
        throw new Error(result.message || "Image upload failed. Please try again.");
      }

      onChange(result.data.url);
      setPreview(result.data.url);
    } catch (uploadError) {
      setPreview("");
      setError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
    } finally {
      setUploading(false);
      onUploadingChange?.(false);
      event.target.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <ProfileAvatar
        src={preview || value}
        alt="Avatar preview"
        size={64}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--muted)]"
      />
      <div className="min-w-0 flex-1">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          disabled={disabled || uploading}
          className="sr-only"
          aria-label="Choose profile avatar image"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled || uploading}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3 text-sm font-bold transition hover:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {uploading ? <LoaderCircle size={17} className="animate-spin" /> : value ? <ImagePlus size={17} /> : <UploadCloud size={17} />}
          {uploading ? "Uploading to ImageBB…" : value ? "Change avatar" : "Upload avatar"}
        </button>
        <p className="mt-2 text-xs text-[var(--muted)]">
          JPG, PNG, or WebP. Maximum file size: 5 MB. Images are hosted by ImageBB.
        </p>
        {error && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{error}</p>}
        {uploading && <p role="status" className="mt-2 text-xs text-[var(--muted)]">Please keep this page open until the upload finishes.</p>}
      </div>
    </div>
  );
}
