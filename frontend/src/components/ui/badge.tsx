import * as React from "react"
import { cn } from "@/lib/utils"

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "active" | "inactive" | "maintenance"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        {
          "bg-gray-100 text-gray-800": variant === "default",
          "bg-green-100 text-green-800": variant === "active",
          "bg-gray-200 text-gray-600": variant === "inactive",
          "bg-yellow-100 text-yellow-800": variant === "maintenance",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
