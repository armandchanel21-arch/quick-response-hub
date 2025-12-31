import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { 
  Ambulance, 
  Flame, 
  ShieldAlert, 
  Car, 
  CloudLightning, 
  HelpCircle 
} from "lucide-react";

const categoryBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold",
  {
    variants: {
      category: {
        medical: "bg-red-100 text-red-700",
        fire: "bg-orange-100 text-orange-700",
        crime: "bg-purple-100 text-purple-700",
        accident: "bg-yellow-100 text-yellow-700",
        natural_disaster: "bg-slate-100 text-slate-700",
        other: "bg-gray-100 text-gray-700",
      },
    },
    defaultVariants: {
      category: "other",
    },
  }
);

const categoryIcons = {
  medical: Ambulance,
  fire: Flame,
  crime: ShieldAlert,
  accident: Car,
  natural_disaster: CloudLightning,
  other: HelpCircle,
};

const categoryLabels = {
  medical: "Medical",
  fire: "Fire",
  crime: "Crime",
  accident: "Accident",
  natural_disaster: "Natural Disaster",
  other: "Other",
};

export interface CategoryBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof categoryBadgeVariants> {}

const CategoryBadge = React.forwardRef<HTMLSpanElement, CategoryBadgeProps>(
  ({ className, category, ...props }, ref) => {
    const Icon = category ? categoryIcons[category] : HelpCircle;
    const label = category ? categoryLabels[category] : "Other";

    return (
      <span
        ref={ref}
        className={cn(categoryBadgeVariants({ category }), className)}
        {...props}
      >
        <Icon className="w-3.5 h-3.5" />
        {label}
      </span>
    );
  }
);
CategoryBadge.displayName = "CategoryBadge";

export { CategoryBadge, categoryBadgeVariants, categoryLabels };
