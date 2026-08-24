"use client";

import { useState } from "react";
import { 
  Search, 
  Bell, 
  Plus, 
  CreditCard, 
  MapPin, 
  AlertCircle, 
  UserPlus,
  Sparkles,
  ChevronDown,
  LogOut,
  User
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function Header({ onOpenAdmissionModal, onOpenFeeModal }) {
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const [branch] = useState("Main Campus - Sector 62");

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (e) {
      router.push("/login");
    }
  };

  const notifications = [
    { id: 1, title: "Fee Reminder Alert", desc: "14 students in NEET Batch A have overdue fees for August.", time: "10 mins ago", type: "warning" },
    { id: 2, title: "New Student Admission", desc: "Ananya Roy registered for IIT-JEE Foundation Batch.", time: "25 mins ago", type: "success" },
    { id: 3, title: "AI Attendance Insight", desc: "Batch 12-Physics overall attendance increased by 8.4%.", time: "1 hour ago", type: "ai" },
  ];

  return (
    <header className="h-16 bg-white border-b border-[#E2E8F0] px-6 flex items-center justify-between sticky top-0 z-20 shadow-xs">
      {/* Left: Global Search & Branch Selection */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" size={16} />
          <Input
            type="text"
            placeholder="Search students by roll no, batch, phone, or faculty..."
            className="pl-9 bg-[#F8FAFC]"
          />
        </div>

        <div className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer hover:bg-[#F1F5F9] transition-colors">
          <MapPin size={14} className="text-[#2563EB]" />
          <span>{branch}</span>
          <ChevronDown size={14} className="text-[#64748B]" />
        </div>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-3">
        <Button
          variant="success"
          size="sm"
          onClick={onOpenFeeModal}
          className="hidden sm:inline-flex gap-1.5"
        >
          <CreditCard size={14} />
          <span>Collect Fee</span>
        </Button>

        <Button
          variant="default"
          size="sm"
          onClick={onOpenAdmissionModal}
          className="gap-1.5"
        >
          <Plus size={16} />
          <span>New Admission</span>
        </Button>

        {/* Notifications Button & Dropdown */}
        <div className="relative">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative"
            aria-label="Notifications"
          >
            <Bell size={16} className="text-[#64748B]" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EF4444] ring-2 ring-white"></span>
          </Button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-[#E2E8F0] rounded-2xl shadow-xl z-50 p-4 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-xs text-[#0F172A]">Institute Alerts</h4>
                  <Badge variant="default">3 New</Badge>
                </div>
                <button className="text-[11px] text-[#2563EB] font-bold hover:underline">
                  Mark all read
                </button>
              </div>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors border border-[#E2E8F0]/60 flex gap-3"
                  >
                    <div className="mt-0.5">
                      {n.type === "warning" && <AlertCircle size={16} className="text-[#F59E0B]" />}
                      {n.type === "success" && <UserPlus size={16} className="text-[#10B981]" />}
                      {n.type === "ai" && <Sparkles size={16} className="text-[#7C3AED]" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-[#0F172A]">{n.title}</p>
                        <span className="text-[10px] text-[#64748B]">{n.time}</span>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5 leading-snug">{n.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="text-[#64748B] hover:text-[#EF4444] hover:bg-red-50"
          title="Sign out from Admin Console"
        >
          <LogOut size={16} />
        </Button>
      </div>
    </header>
  );
}
