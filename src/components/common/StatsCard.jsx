"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatsCard({ title, value, subtext, change, isPositive, icon: Icon, colorTheme = "primary" }) {
  const themeStyles = {
    primary: {
      iconBg: "bg-[#2563EB]/10 text-[#2563EB]",
      border: "hover:border-[#2563EB]/40",
    },
    secondary: {
      iconBg: "bg-[#4F46E5]/10 text-[#4F46E5]",
      border: "hover:border-[#4F46E5]/40",
    },
    ai: {
      iconBg: "bg-[#7C3AED]/15 text-[#7C3AED]",
      border: "border-[#E9D5FF] bg-gradient-to-br from-white to-[#FAF5FF] hover:border-[#7C3AED]/50",
    },
    success: {
      iconBg: "bg-[#10B981]/10 text-[#10B981]",
      border: "hover:border-[#10B981]/40",
    },
  };

  const style = themeStyles[colorTheme] || themeStyles.primary;

  return (
    <div className={`eduleap-card p-5 ${style.border}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">{title}</span>
        {Icon && (
          <div className={`p-2.5 rounded-xl ${style.iconBg} transition-transform hover:scale-105`}>
            <Icon size={20} />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <h3 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">{value}</h3>
        {change && (
          <div
            className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
              isPositive ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#EF4444]/10 text-[#EF4444]"
            }`}
          >
            {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            <span>{change}</span>
          </div>
        )}
      </div>

      {subtext && <p className="text-xs text-[#64748B] font-medium mt-1.5">{subtext}</p>}
    </div>
  );
}
