"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Users, 
  CheckCircle2, 
  CreditCard, 
  Calendar, 
  Trophy, 
  Send, 
  Bell, 
  LogOut, 
  PhoneCall,
  Loader2,
  QrCode
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ReceiptModal from "@/components/modals/ReceiptModal";

export default function ParentDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  useEffect(() => {
    async function loadParentData() {
      try {
        const res = await fetch("/api/parent/dashboard");
        if (res.ok) {
          const json = await res.json();
          if (json.success) setData(json.data);
        }
      } catch (err) {
        console.error("Failed to load parent portal data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadParentData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 space-y-3">
        <Loader2 size={36} className="animate-spin text-[#2563EB]" />
        <p className="text-xs font-extrabold text-[#64748B]">Loading Parent Guardian Portal...</p>
      </div>
    );
  }

  const parent = data || {
    parentName: "Suresh Verma",
    email: "suresh@parent.com",
    phone: "+91 98333 44556",
    wards: [
      {
        id: "1",
        name: "Rahul Verma",
        rollNo: "EL-4080",
        course: "Class 10 Foundation & JEE Prep",
        batch: "Class 10 Foundation Batch A",
        attendanceRate: 94,
        feeStatus: "Partial",
        totalFee: 65000,
        paidAmount: 40000,
        dueAmount: 25000,
        nextDueDate: "15 Sep 2026",
        recentRemarks: "Excellent performance in Mathematics. Attendance is 94%. Please ensure completion of Chemistry homework assignments.",
        latestScorecard: {
          testName: "JEE Advanced Mock Test #4",
          score: "248 / 300",
          percentile: "98.2%",
          rank: "#3 in Batch",
        },
      },
    ],
    instituteNotice: "Parent-Teacher Meeting scheduled for Saturday, 5th September 2026. Please visit the main Noida campus between 10:00 AM - 1:00 PM.",
  };

  const ward = parent.wards[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8 space-y-6">
      {/* Top Navbar Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] text-white shadow-md shadow-[#4F46E5]/20">
            <Users size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="ai" className="uppercase text-[10px]">Parent & Guardian Desk</Badge>
            </div>
            <h1 className="text-xl font-extrabold text-[#0F172A] mt-0.5">Welcome, {parent.parentName}</h1>
            <p className="text-xs text-[#64748B]">Monitoring Student Ward: <strong>{ward.name} ({ward.rollNo})</strong></p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <Button variant="outline" size="sm" onClick={() => router.push("/")} className="text-xs">
            Admin View
          </Button>
          <Button variant="destructive" size="sm" onClick={handleLogout} className="gap-1.5 text-xs">
            <LogOut size={14} />
            <span>Sign Out</span>
          </Button>
        </div>
      </div>

      {/* Ward Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-[#2563EB]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Student Ward</span>
            <h3 className="text-xl font-extrabold text-[#0F172A] mt-1">{ward.name}</h3>
            <p className="text-xs text-[#2563EB] font-bold mt-0.5">{ward.batch}</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#10B981]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Attendance Rate</span>
            <h3 className="text-2xl font-extrabold text-[#10B981] mt-1">{ward.attendanceRate}%</h3>
            <p className="text-xs text-[#64748B] mt-0.5">Regular & Punctual Attendance</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#F59E0B]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Fee Installment Status</span>
            <h3 className="text-2xl font-extrabold text-[#F59E0B] mt-1">₹{ward.dueAmount.toLocaleString()} Pending</h3>
            <p className="text-xs text-[#64748B] mt-0.5">Due Date: <strong>{ward.nextDueDate}</strong></p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#7C3AED]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Latest Test Performance</span>
            <h3 className="text-2xl font-extrabold text-[#7C3AED] mt-1">{ward.latestScorecard.percentile}</h3>
            <p className="text-xs text-[#64748B] mt-0.5">{ward.latestScorecard.rank} ({ward.latestScorecard.score})</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Fee Ledger & Remarks (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Fee Installment Breakdown */}
          <Card>
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-row items-center justify-between">
              <div>
                <CardTitle>Coaching Fee Installment Ledger</CardTitle>
                <CardDescription>View payments made, pending dues, and download official receipts</CardDescription>
              </div>
              <Badge variant={ward.feeStatus === "Paid" ? "success" : "warning"}>{ward.feeStatus} Status</Badge>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-4 p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] text-center">
                <div>
                  <span className="text-[10px] font-bold text-[#64748B] uppercase block">Total Course Fee</span>
                  <span className="text-lg font-extrabold text-[#0F172A]">₹{ward.totalFee.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#64748B] uppercase block">Paid Amount</span>
                  <span className="text-lg font-extrabold text-[#10B981]">₹{ward.paidAmount.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#64748B] uppercase block">Pending Due</span>
                  <span className="text-lg font-extrabold text-[#EF4444]">₹{ward.dueAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setSelectedReceipt({
                      receiptNo: "REC-8842",
                      studentName: ward.name,
                      rollNo: ward.rollNo,
                      course: ward.course,
                      batch: ward.batch,
                      amount: ward.paidAmount,
                      paymentDate: "10 Aug 2026",
                      mode: "UPI / Bank Transfer",
                      txnId: "UPI984210748",
                      parentName: parent.parentName,
                    })
                  }
                  className="w-full sm:w-auto text-xs gap-1.5"
                >
                  <CreditCard size={14} />
                  <span>View & Download Paid Receipt</span>
                </Button>

                <Button
                  variant="success"
                  size="sm"
                  onClick={() => {
                    const text = encodeURIComponent(`Dear EduLeap Desk, I am paying the pending fee of ₹${ward.dueAmount} for ${ward.name} (${ward.rollNo}). Please share UPI QR code.`);
                    window.open(`https://wa.me/?text=${text}`, "_blank");
                  }}
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#128C7E] text-white text-xs gap-1.5"
                >
                  <Send size={14} />
                  <span>Pay via WhatsApp / UPI</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Academic Counselor Remarks */}
          <Card>
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <CardTitle className="text-sm">Academic Counselor Remarks & Observations</CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-1.5">
                <span className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  Faculty Feedback Report
                </span>
                <p className="text-xs text-amber-900 leading-relaxed">
                  &quot;{ward.recentRemarks}&quot;
                </p>

              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Notices & PTM Alerts (1 col) */}
        <div className="space-y-6">
          {/* Institute Circulars Card */}
          <Card>
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <Bell size={18} className="text-[#2563EB]" />
                <CardTitle className="text-sm">Institute Circulars & Notices</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-5 space-y-3">
              <div className="p-3.5 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-1">
                <Badge variant="ai" className="text-[10px]">Official Notice</Badge>
                <p className="text-xs font-bold text-[#0F172A] mt-1">{parent.instituteNotice}</p>
                <span className="text-[10px] text-[#64748B] block mt-1">Issued: EduLeap Noida Campus Desk</span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(`tel:${parent.phone}`)}
                className="w-full text-xs gap-1.5"
              >
                <PhoneCall size={14} />
                <span>Call Campus Counselor</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <ReceiptModal
        isOpen={!!selectedReceipt}
        onClose={() => setSelectedReceipt(null)}
        receipt={selectedReceipt}
      />
    </div>
  );
}
