import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-[var(--color-text)] placeholder:text-[var(--color-muted)] selection:bg-[var(--color-primary)] selection:text-white border-[var(--color-border)] flex h-9 w-full min-w-0 rounded-xl border bg-[var(--color-surface)] px-3 py-1 text-base shadow-xs transition-[color,box-shadow] duration-200 outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 md:text-sm",
        "focus-visible:border-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[rgba(60,145,230,0.35)]",
        "aria-invalid:ring-[var(--color-error)]/20 aria-invalid:border-[var(--color-error)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
