import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/20",
        secondary:
          "bg-[#4F46E5]/10 text-[#4F46E5] border border-[#4F46E5]/20",
        ai:
          "bg-[#7C3AED]/15 text-[#7C3AED] border border-[#7C3AED]/25",
        success:
          "bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20",
        warning:
          "bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/20",
        destructive:
          "bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20",
        outline:
          "border border-[#E2E8F0] text-[#64748B]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
