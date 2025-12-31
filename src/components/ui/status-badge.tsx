import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition-colors",
  {
    variants: {
      status: {
        pending: "bg-amber-50 text-amber-700 border-amber-200",
        assigned: "bg-blue-50 text-blue-700 border-blue-200",
        resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
      },
    },
    defaultVariants: {
      status: "pending",
    },
  }
);

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeVariants> {
  pulse?: boolean;
}

const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ className, status, pulse, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(statusBadgeVariants({ status }), className)}
        {...props}
      >
        <span
          className={cn(
            "w-2 h-2 rounded-full",
            status === "pending" && "bg-amber-500",
            status === "assigned" && "bg-blue-500",
            status === "resolved" && "bg-emerald-500",
            pulse && status === "pending" && "animate-pulse"
          )}
        />
        {children}
      </span>
    );
  }
);
StatusBadge.displayName = "StatusBadge";

export { StatusBadge, statusBadgeVariants };
