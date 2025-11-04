import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[rgba(60,145,230,0.4)] aria-invalid:ring-[var(--color-error)]/20 aria-invalid:border-[var(--color-error)]",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-primary)] text-white shadow-xs hover:bg-[#2E7FCD]",
        gradient:
          "bg-gradient-to-r from-[#3C91E6] to-[#4CB7A5] text-white shadow-[0_4px_14px_rgba(60,145,230,0.25)] hover:from-[#2E7FCD] hover:to-[#3DA090] hover:shadow-[0_6px_18px_rgba(60,145,230,0.35)] transition-all duration-180",
        destructive:
          "bg-[var(--color-error)] text-white shadow-xs hover:bg-[#D55A3F] focus-visible:ring-[var(--color-error)]/20",
        outline:
          "border border-[var(--color-secondary)] bg-transparent text-[var(--color-secondary)] shadow-xs hover:bg-[rgba(76,183,165,0.10)]",
        secondary:
          "bg-[var(--color-secondary)] text-white shadow-xs hover:bg-[#3DA090]",
        ghost:
          "hover:bg-[rgba(60,145,230,0.10)] hover:text-[var(--color-primary)]",
        link: "text-[var(--color-primary)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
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
