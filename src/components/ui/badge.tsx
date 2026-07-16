import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-none border px-2.5 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-caution focus-visible:ring-caution/50 focus-visible:ring-[3px] aria-invalid:ring-blood/20 aria-invalid:border-blood transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-blood/35 bg-[#120000] text-[#f5f5f5] shadow-[0_0_12px_rgba(255,0,0,0.12)] [a&]:hover:bg-[#1c0000]",
        secondary:
          "border-white/10 bg-white/5 text-[#f5f5f5] [a&]:hover:bg-white/10",
        destructive:
          "border-blood/70 bg-blood text-white [a&]:hover:bg-crimson focus-visible:ring-blood/20",
        outline:
          "border-blood/30 bg-transparent text-[#f5f5f5] [a&]:hover:bg-[#120000] [a&]:hover:text-caution",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
