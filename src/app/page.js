"use client";

import { useState, useEffect } from "react";
import { 
  Users, 
  CreditCard, 
  CalendarCheck, 
  Sparkles, 
  TrendingUp, 
  ArrowUpRight, 
  BookOpen, 
  Send, 
  ChevronRight,
  Loader2
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip 
} from "recharts";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState({
    totalStudents: 1248,
    totalStudentsGrowth: "+12.4%",
    monthlyRevenue: "₹18.4 Lakhs",
    revenueGrowth: "+8.1%",
    avgAttendance: "93.8%",
    attendanceGrowth: "+2.4%",
    aiAcademicIndex: "88.5 / 100",
    aiIndexGrowth: "+5.0%",
    activeBatches: 18,
  });
  const [revenueData, setRevenueData] = useState([
    { month: "Mar", revenue: 12.4, admissions: 65 },
    { month: "Apr", revenue: 14.8, admissions: 82 },
    { month: "May", revenue: 16.2, admissions: 95 },
    { month: "Jun", revenue: 15.0, admissions: 78 },
    { month: "Jul", revenue: 19.5, admissions: 110 },
    { month: "Aug", revenue: 18.4, admissions: 104 },
  ]);
  const [recentAdmissions, setRecentAdmissions] = useState([]);
  const [feeDues, setFeeDues] = useState([]);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const res = await fetch("/api/dashboard");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setKpis(json.data.kpis);
            if (json.data.revenueChart) setRevenueData(json.data.revenueChart);
            if (json.data.recentAdmissions) setRecentAdmissions(json.data.recentAdmissions);
            if (json.data.feeDues) setFeeDues(json.data.feeDues);
          }
        }
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  const handleSendReminder = (f) => {
    const text = encodeURIComponent(
      `Dear Parent of ${f.name} (${f.rollNo}),\n\nThis is a notification from EduLeap Coaching Academy. A fee installment of ${f.dueAmount} for ${f.batch} is pending (Due date: ${f.dueDate}).\n\nPlease remit the balance to ensure regular academic records.\n\nThank you,\nEduLeap Accounts.`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };


  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome Bar */}
      <div className="bg-gradient-to-r from-[#2563EB] to-[#4F46E5] rounded-2xl p-6 text-white shadow-lg shadow-[#2563EB]/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-white/20 text-white border-none uppercase tracking-wider">
              EduLeap Admin Center
            </Badge>
            <span className="text-xs text-blue-100 font-medium">Session 2026-27</span>
          </div>
          <h1 className="text-2xl font-extrabold mt-1 tracking-tight">Institute Overview & Analytics</h1>
          <p className="text-xs text-blue-100 mt-1 max-w-xl">
            {kpis.totalStudents.toLocaleString()} students enrolled across {kpis.activeBatches} active batches. Real-time PostgreSQL database synchronization active.
          </p>
        </div>

        <div className="flex items-center gap-3 self-stretch md:self-auto">
          <Button asChild variant="ai">
            <Link href="/ai-assistant" className="gap-2">
              <Sparkles size={16} />
              <span>Launch AI Studio</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="bg-white text-[#2563EB] hover:bg-blue-50 border-none">
            <Link href="/students" className="gap-2">
              <BookOpen size={16} />
              <span>Student Directory</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:border-[#2563EB]/40">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Total Students</span>
              <div className="p-2.5 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                <Users size={18} />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#0F172A]">
                {loading ? <Loader2 size={24} className="animate-spin text-[#2563EB]" /> : kpis.totalStudents.toLocaleString()}
              </h3>
              <Badge variant="success" className="gap-1">
                <TrendingUp size={11} /> {kpis.totalStudentsGrowth}
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] font-medium mt-1.5">Active in {kpis.activeBatches} coaching batches</p>
          </CardContent>
        </Card>

        <Card className="hover:border-[#10B981]/40">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Monthly Fees</span>
              <div className="p-2.5 rounded-xl bg-[#10B981]/10 text-[#10B981]">
                <CreditCard size={18} />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#0F172A]">{kpis.monthlyRevenue}</h3>
              <Badge variant="success" className="gap-1">
                <TrendingUp size={11} /> {kpis.revenueGrowth}
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] font-medium mt-1.5">82% of August target collected</p>
          </CardContent>
        </Card>

        <Card className="hover:border-[#4F46E5]/40">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Avg Attendance</span>
              <div className="p-2.5 rounded-xl bg-[#4F46E5]/10 text-[#4F46E5]">
                <CalendarCheck size={18} />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#0F172A]">{kpis.avgAttendance}</h3>
              <Badge variant="success" className="gap-1">
                <TrendingUp size={11} /> {kpis.attendanceGrowth}
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] font-medium mt-1.5">Across all daily lectures</p>
          </CardContent>
        </Card>

        <Card variant="ai">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#7C3AED] uppercase tracking-wider">AI Academic Index</span>
              <div className="p-2.5 rounded-xl bg-[#7C3AED]/15 text-[#7C3AED]">
                <Sparkles size={18} />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#0F172A]">{kpis.aiAcademicIndex}</h3>
              <Badge variant="ai" className="gap-1">
                <TrendingUp size={11} /> {kpis.aiIndexGrowth}
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] font-medium mt-1.5">Predictive JEE/NEET rank score</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts & AI Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Fee Revenue & Admission Trends</CardTitle>
              <CardDescription>Monthly revenue in Lakhs (₹) vs new admissions</CardDescription>
            </div>
            <Badge variant="default">2026 Financial Year</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", border: "1px solid #E2E8F0", fontSize: "12px" }}
                    formatter={(val) => [`₹${val} Lakhs`, "Revenue"]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card variant="ai" className="flex flex-col justify-between">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-xl bg-[#7C3AED] text-white">
                <Sparkles size={16} />
              </div>
              <CardTitle className="text-base">EduLeap AI Assistant</CardTitle>
            </div>
            <Badge variant="ai">LIVE</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-[#64748B]">
              Real-time automated insights analyzing student test marks, attendance drop-offs, and fee due cycles.
            </p>

            <div className="space-y-2.5">
              <div className="p-3 bg-white rounded-xl border border-[#E9D5FF] shadow-2xs">
                <div className="flex items-center justify-between text-xs font-bold text-[#7C3AED]">
                  <span>NEET Batch A Alert</span>
                  <span>High Impact</span>
                </div>
                <p className="text-xs text-[#0F172A] mt-1">
                  3 students missed last 2 Organic Chemistry tests. Risk score: Medium.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-[#E9D5FF] shadow-2xs">
                <div className="flex items-center justify-between text-xs font-bold text-[#10B981]">
                  <span>Fee Cycle Recommendation</span>
                  <span>Auto Draft</span>
                </div>
                <p className="text-xs text-[#0F172A] mt-1">
                  14 automated WhatsApp reminders ready for pending August installments.
                </p>
              </div>
            </div>

            <Button asChild variant="ai" className="w-full mt-2 gap-2">
              <Link href="/ai-assistant">
                <span>Open AI Action Center</span>
                <ChevronRight size={16} />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Admissions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Student Admissions</CardTitle>
              <CardDescription>Latest registered students across batches</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/students" className="gap-1 text-[#2563EB]">
                <span>View All</span>
                <ArrowUpRight size={14} />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead>Fee Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentAdmissions.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>
                      <p className="font-bold text-[#0F172A]">{s.name}</p>
                      <p className="text-[10px] text-[#64748B]">{s.rollNo}</p>
                    </TableCell>
                    <TableCell>{s.batch}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          s.feeStatus === "Paid"
                            ? "success"
                            : s.feeStatus === "Partial"
                            ? "warning"
                            : "destructive"
                        }
                      >
                        {s.feeStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-bold">{s.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Fee Dues */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Pending Fee Dues & Alerts</CardTitle>
              <CardDescription>Upcoming & overdue installment reminders</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/fees" className="gap-1 text-[#4F46E5]">
                <span>Fee Desk</span>
                <ArrowUpRight size={14} />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {feeDues.map((f) => (
              <div
                key={f.id}
                className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-[#0F172A]">{f.name}</span>
                    <span className="text-[10px] text-[#64748B]">({f.rollNo})</span>
                  </div>
                  <p className="text-xs text-[#64748B]">{f.batch} • Due: {f.dueDate}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-xs text-[#EF4444]">{f.dueAmount}</span>
                  <Button
                    variant="default"
                    size="icon"
                    onClick={() => handleSendReminder(f)}
                    className="h-8 w-8"
                    title="Send WhatsApp Reminder"
                  >
                    <Send size={12} />
                  </Button>
                </div>

              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
