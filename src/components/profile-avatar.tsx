"use client";

import { useState } from "react";
import Image from "next/image";
import { UserRound } from "lucide-react";

type ProfileAvatarProps = {
  src?: string | null;
  alt?: string;
  size?: number;
  className?: string;
};

export default function ProfileAvatar({
  src,
  alt = "Profile avatar",
  size = 40,
  className = "",
}: ProfileAvatarProps) {
  const normalizedSrc = src?.trim() || "";
  const [failedSrc, setFailedSrc] = useState("");

  const canShowImage = Boolean(normalizedSrc) && failedSrc !== normalizedSrc;

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
      style={{ width: size, height: size }}
    >
      {canShowImage ? (
        <Image
          src={normalizedSrc}
          alt={alt}
          width={size}
          height={size}
          unoptimized
          onError={() => setFailedSrc(normalizedSrc)}
          className="h-full w-full object-cover"
        />
      ) : (
        <UserRound size={Math.max(16, Math.round(size * 0.48))} aria-hidden="true" />
      )}
    </span>
  );
}
