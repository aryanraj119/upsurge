import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-white/30 selection:bg-caution selection:text-black h-10 w-full min-w-0 rounded-none border border-blood/25 bg-black/70 px-3 py-2 text-base text-[#f5f5f5] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition-[color,box-shadow,border-color] outline-none backdrop-blur-sm file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-blood focus-visible:ring-blood/30 focus-visible:ring-[3px]",
        "aria-invalid:ring-blood/20 aria-invalid:border-blood",
        className
      )}
      {...props}
    />
  )
}

export { Input }
