"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface CrimeEmblemProps {
  className?: string;
  variant?: "hero" | "compact";
}

export function CrimeEmblem({ className, variant = "hero" }: CrimeEmblemProps) {
  const compact = variant === "compact";

  return (
    <div
      role="img"
      aria-label="UPSURGE 2K26 logo"
      className={cn(
        "relative isolate aspect-square overflow-hidden",
        compact ? "w-full" : "w-full max-w-[720px]",
        className
      )}
    >
      <Image
        src="/upsurge-logo.png"
        alt=""
        fill
        priority={!compact}
        sizes={compact ? "128px" : "(min-width: 1024px) 560px, 90vw"}
        className="object-contain"
      />
    </div>
  );
}
