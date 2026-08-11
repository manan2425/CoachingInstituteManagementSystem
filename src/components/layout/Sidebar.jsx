"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CalendarCheck, 
  CreditCard, 
  GraduationCap, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight,
  Zap,
  Trophy,
  UserCheck,
  FileText,
  Megaphone,
  Receipt,
  Calendar,
  FileCheck,
  Layers,
  Settings
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Sidebar({ collapsed, setCollapsed }) {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Students", href: "/students", icon: Users, badge: "1,240" },
    { name: "Exams & Ranks", href: "/exams", icon: Trophy, badge: "Tests" },
    { name: "Inquiries & Leads", href: "/enquiries", icon: UserCheck, badge: "Leads" },
    { name: "Batches & Courses", href: "/batches", icon: BookOpen, badge: "18 Active" },
    { name: "Course Modules", href: "/courses", icon: Layers },
    { name: "Timetable Grid", href: "/timetable", icon: Calendar },
    { name: "Assignments Desk", href: "/assignments", icon: FileCheck, badge: "Grade" },
    { name: "Attendance", href: "/attendance", icon: CalendarCheck },
    { name: "Syllabus & Material", href: "/syllabus", icon: FileText },
    { name: "Fees & Payments", href: "/fees", icon: CreditCard, alert: true },
    { name: "Notice Board", href: "/announcements", icon: Megaphone },
    { name: "Expenses & Ledger", href: "/expenses", icon: Receipt },
    { name: "Faculty & Staff", href: "/faculty", icon: GraduationCap },
    { name: "Academy Settings", href: "/settings", icon: Settings },
    { name: "AI Assistant", href: "/ai-assistant", icon: Sparkles, isAi: true, badge: "PRO" },
  ];

  return (
    <aside 
      className={`fixed top-0 left-0 h-screen bg-white border-r border-[#E2E8F0] z-30 transition-all duration-300 flex flex-col justify-between ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand Header */}
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#E2E8F0]">
          <Link href="/" className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#7C3AED] flex items-center justify-center text-white font-bold text-xl shadow-sm shrink-0">
              E
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-extrabold text-lg text-[#0F172A] tracking-tight leading-none flex items-center gap-1.5">
                  EduLeap <Badge variant="default" className="text-[9px] px-1.5 py-0 uppercase">Admin</Badge>
                </span>
                <span className="text-xs text-[#64748B] font-medium mt-0.5">Coaching System</span>
              </div>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="h-8 w-8 text-[#64748B]"
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </Button>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1 mt-1 overflow-y-auto max-h-[calc(100vh-210px)] scrollbar-thin">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl font-bold text-xs transition-all ${
                  isActive
                    ? item.isAi
                      ? "bg-[#7C3AED] text-white shadow-md shadow-[#7C3AED]/20"
                      : "bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/20"
                    : item.isAi
                    ? "text-[#7C3AED] hover:bg-[#7C3AED]/10"
                    : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                }`}
                title={collapsed ? item.name : undefined}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon size={18} className={isActive ? "text-white" : item.isAi ? "text-[#7C3AED]" : "text-[#64748B]"} />
                  {!collapsed && <span className="truncate">{item.name}</span>}
                </div>

                {!collapsed && item.badge && (
                  <Badge
                    variant={isActive ? "outline" : item.isAi ? "ai" : "outline"}
                    className={isActive ? "bg-white/20 text-white border-none" : undefined}
                  >
                    {item.badge}
                  </Badge>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / AI Card & Admin Profile */}
      <div className="p-3 space-y-3 border-t border-[#E2E8F0]">
        {!collapsed && (
          <div className="bg-gradient-to-br from-white to-[#FAF5FF] border border-[#E9D5FF] p-3.5 rounded-2xl shadow-xs">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1 rounded-lg bg-[#7C3AED] text-white">
                <Zap size={12} />
              </div>
              <span className="text-xs font-bold text-[#7C3AED]">EduLeap AI Active</span>
            </div>
            <p className="text-[11px] text-[#64748B] mb-2.5">
              Automated parent alerts & doubt analytics enabled.
            </p>
            <Button asChild variant="ai" size="sm" className="w-full">
              <Link href="/ai-assistant">Open AI Studio</Link>
            </Button>
          </div>
        )}

        <div className="flex items-center gap-3 p-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-[#2563EB] text-white">AD</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#0F172A] truncate">Dr. Rajesh Sharma</p>
              <p className="text-[11px] text-[#64748B] truncate">Director / Head Admin</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
