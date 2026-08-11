"use client";

import { useState } from "react";
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  BookOpen, 
  CalendarCheck, 
  CreditCard, 
  Trophy, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Sparkles, 
  FileText 
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function StudentProfileModal({ isOpen, onClose, student }) {
  const [activeTab, setActiveTab] = useState("overview");

  if (!student) return null;

  // Default fallback data if student object is partial
  const studentData = {
    name: student.name || "Aarav Sharma",
    rollNo: student.rollNo || "EL-4082",
    gender: student.gender || "Male",
    phone: student.phone || "+91 98765 43210",
    email: student.email || "aarav.sharma@example.com",
    course: student.course || "IIT-JEE Advanced (2 Year)",
    batch: student.batch || "JEE Mastermind 2026",
    parentName: student.parentName || "Ramesh Sharma",
    parentPhone: student.parentPhone || "+91 98111 22334",
    feeStatus: student.feeStatus || "Paid",
    admissionDate: student.admissionDate || "12 May 2026",
    totalFee: student.totalFee || "₹65,000",
    paidFee: student.paidFee || "₹65,000",
    pendingFee: student.pendingFee || "₹0",
    attendanceRate: student.attendanceRate || 94.2,
    rank: student.rank || "AIR #412",
    recentScores: [
      { testName: "JEE Advanced Mock Test #4", date: "05 Aug 2026", score: "248 / 300", percentile: "98.4%", status: "Top 5%" },
      { testName: "Physics Weekly Quiz - Mechanics", date: "28 Jul 2026", score: "88 / 100", percentile: "96.1%", status: "Passed" },
      { testName: "Organic Chemistry Mid-Term", date: "15 Jul 2026", score: "74 / 100", percentile: "90.2%", status: "Passed" },
    ],
    feeHistory: [
      { receiptNo: "RCT-99120", date: "12 May 2026", amount: "₹35,000", mode: "UPI / GPay", installment: "1st Installment" },
      { receiptNo: "RCT-99480", date: "10 Jul 2026", amount: "₹30,000", mode: "Net Banking", installment: "2nd Installment" },
    ]
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14 rounded-2xl">
              <AvatarFallback className="bg-[#2563EB] text-white font-extrabold text-xl rounded-2xl">
                {studentData.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <DialogTitle className="text-xl font-extrabold text-[#0F172A]">
                  {studentData.name}
                </DialogTitle>
                <Badge variant="default" className="text-xs">
                  {studentData.rollNo}
                </Badge>
                <Badge
                  variant={
                    studentData.feeStatus === "Paid"
                      ? "success"
                      : studentData.feeStatus === "Partial"
                      ? "warning"
                      : "destructive"
                  }
                >
                  {studentData.feeStatus} Dues
                </Badge>
              </div>
              <DialogDescription className="text-xs text-[#64748B] mt-1 flex items-center gap-3">
                <span>Batch: <strong className="text-[#0F172A]">{studentData.batch}</strong></span>
                <span>•</span>
                <span>Course: <strong className="text-[#2563EB]">{studentData.course}</strong></span>
              </DialogDescription>
            </div>
          </div>

          {/* Sub Navigation Bar */}
          <div className="flex items-center gap-2 pt-4 border-t border-[#E2E8F0] mt-3">
            <Button
              variant={activeTab === "overview" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("overview")}
              className="text-xs gap-1.5"
            >
              <User size={14} />
              <span>Student Details</span>
            </Button>

            <Button
              variant={activeTab === "academics" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("academics")}
              className="text-xs gap-1.5"
            >
              <Trophy size={14} />
              <span>Test Performance</span>
            </Button>

            <Button
              variant={activeTab === "attendance" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("attendance")}
              className="text-xs gap-1.5"
            >
              <CalendarCheck size={14} />
              <span>Attendance ({studentData.attendanceRate}%)</span>
            </Button>

            <Button
              variant={activeTab === "fees" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("fees")}
              className="text-xs gap-1.5"
            >
              <CreditCard size={14} />
              <span>Fee Ledger</span>
            </Button>
          </div>
        </DialogHeader>

        {/* Tab 1: Overview & Parent Contact */}
        {activeTab === "overview" && (
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] space-y-3">
                <h4 className="text-xs font-bold text-[#2563EB] uppercase tracking-wider flex items-center gap-1.5">
                  <User size={14} />
                  Personal Details
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Gender:</span>
                    <span className="font-semibold text-[#0F172A]">{studentData.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Phone Number:</span>
                    <span className="font-semibold text-[#0F172A]">{studentData.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Email:</span>
                    <span className="font-semibold text-[#0F172A]">{studentData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Admission Date:</span>
                    <span className="font-semibold text-[#0F172A]">{studentData.admissionDate}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] space-y-3">
                <h4 className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider flex items-center gap-1.5">
                  <Phone size={14} />
                  Parent & Emergency Contact
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Parent Name:</span>
                    <span className="font-semibold text-[#0F172A]">{studentData.parentName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Parent Phone:</span>
                    <span className="font-semibold text-[#2563EB] font-bold">{studentData.parentPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">SMS Alerts:</span>
                    <Badge variant="success">Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Branch Campus:</span>
                    <span className="font-semibold text-[#0F172A]">Main Campus (Sector 62)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Insights Card */}
            <div className="p-4 bg-gradient-to-r from-[#FAF5FF] to-[#F3E8FF] border border-[#E9D5FF] rounded-2xl flex items-start gap-3">
              <div className="p-2 bg-[#7C3AED] text-white rounded-xl shrink-0">
                <Sparkles size={16} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h5 className="text-xs font-bold text-[#7C3AED]">AI Academic Recommendation</h5>
                  <Badge variant="ai">JEE AIR Ranker</Badge>
                </div>
                <p className="text-xs text-[#0F172A] leading-relaxed">
                  {studentData.name} displays top 5% proficiency in Physics & Mathematics. Recommended to assign Advanced Level Problem Sheets and practice 2025 Past Papers.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Test Performance */}
        {activeTab === "academics" && (
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] font-bold block uppercase">Predicted Rank</span>
                <span className="text-base font-extrabold text-[#7C3AED]">{studentData.rank}</span>
              </div>
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] font-bold block uppercase">Avg Percentile</span>
                <span className="text-base font-extrabold text-[#2563EB]">96.8%</span>
              </div>
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] font-bold block uppercase">Tests Taken</span>
                <span className="text-base font-extrabold text-[#10B981]">14 / 14</span>
              </div>
            </div>

            <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Test Name</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Percentile</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentData.recentScores.map((sc, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-bold text-[#0F172A]">{sc.testName}</TableCell>
                      <TableCell className="text-xs text-[#64748B]">{sc.date}</TableCell>
                      <TableCell className="font-bold text-[#2563EB]">{sc.score}</TableCell>
                      <TableCell className="font-bold text-[#7C3AED]">{sc.percentile}</TableCell>
                      <TableCell>
                        <Badge variant="success">{sc.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* Tab 3: Attendance History */}
        {activeTab === "attendance" && (
          <div className="space-y-4 py-2">
            <div className="p-4 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] space-y-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-[#0F172A]">Overall Lecture Attendance</span>
                <span className="text-[#10B981]">{studentData.attendanceRate}%</span>
              </div>
              <Progress value={studentData.attendanceRate} colorClass="bg-[#10B981]" />
              <p className="text-[11px] text-[#64748B]">Attended 52 out of 55 scheduled lectures this session.</p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-[#10B981]/10 rounded-xl border border-[#10B981]/30">
                <span className="text-[10px] text-[#64748B] font-bold uppercase block">Present Days</span>
                <span className="text-lg font-extrabold text-[#10B981]">52 Days</span>
              </div>
              <div className="p-3 bg-[#EF4444]/10 rounded-xl border border-[#EF4444]/30">
                <span className="text-[10px] text-[#64748B] font-bold uppercase block">Absent Days</span>
                <span className="text-lg font-extrabold text-[#EF4444]">2 Days</span>
              </div>
              <div className="p-3 bg-[#F59E0B]/10 rounded-xl border border-[#F59E0B]/30">
                <span className="text-[10px] text-[#64748B] font-bold uppercase block">Late Arrivals</span>
                <span className="text-lg font-extrabold text-[#F59E0B]">1 Day</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Fee Ledger */}
        {activeTab === "fees" && (
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] font-bold block uppercase">Total Annual Fee</span>
                <span className="text-sm font-extrabold text-[#0F172A]">{studentData.totalFee}</span>
              </div>
              <div className="p-3 bg-[#10B981]/10 rounded-xl border border-[#10B981]/30">
                <span className="text-[10px] text-[#64748B] font-bold block uppercase">Total Paid</span>
                <span className="text-sm font-extrabold text-[#10B981]">{studentData.paidFee}</span>
              </div>
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] font-bold block uppercase">Pending Dues</span>
                <span className="text-sm font-extrabold text-[#EF4444]">{studentData.pendingFee}</span>
              </div>
            </div>

            <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Receipt #</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Installment</TableHead>
                    <TableHead>Mode</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentData.feeHistory.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-bold text-[#2563EB]">{item.receiptNo}</TableCell>
                      <TableCell className="text-xs text-[#64748B]">{item.date}</TableCell>
                      <TableCell className="text-xs font-semibold">{item.installment}</TableCell>
                      <TableCell className="text-xs">{item.mode}</TableCell>
                      <TableCell className="text-right font-extrabold text-[#10B981]">{item.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
