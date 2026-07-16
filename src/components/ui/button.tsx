import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none border text-sm font-medium transition-all duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-caution focus-visible:ring-caution/50 focus-visible:ring-[3px] focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:ring-blood/20 aria-invalid:border-blood",
  {
    variants: {
      variant: {
        default:
          "border-blood/70 bg-gradient-to-r from-[#700000] via-[#b30000] to-[#ff1a1a] text-[#f5f5f5] shadow-[0_0_20px_rgba(255,0,0,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(255,0,0,0.5)] hover:[animation:shake_180ms_linear_1]",
        destructive:
          "border-blood/80 bg-[#b30000] text-white shadow-[0_0_20px_rgba(255,0,0,0.28)] hover:bg-[#ff1a1a] hover:shadow-[0_0_28px_rgba(255,0,0,0.45)]",
        outline:
          "border-blood/40 bg-black/70 text-[#f5f5f5] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] hover:border-blood hover:bg-[#120000] hover:text-caution hover:shadow-[0_0_18px_rgba(255,0,0,0.22)]",
        secondary:
          "border border-white/10 bg-white/5 text-[#f5f5f5] hover:border-white/20 hover:bg-white/10",
        ghost:
          "border-transparent text-[#f5f5f5] hover:bg-white/5 hover:text-caution",
        link: "border-transparent text-caution underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2 has-[>svg]:px-3",
        sm: "h-9 gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-12 px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
