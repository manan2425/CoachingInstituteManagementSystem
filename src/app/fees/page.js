"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  CreditCard, 
  Search, 
  Filter, 
  Send, 
  Receipt,
  Download,
  Loader2
} from "lucide-react";
import FeeModal from "@/components/modals/FeeModal";
import ReceiptModal from "@/components/modals/ReceiptModal";
import { exportToCsv } from "@/lib/export-utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function FeesPage() {
  const [isFeeModalOpen, setIsFeeModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [feeLogs, setFeeLogs] = useState([]);
  const [stats, setStats] = useState({
    totalCollected: "₹18,40,000",
    pendingInstallments: "₹3,20,000",
    overdueAccounts: "14 Students",
  });
  const [loading, setLoading] = useState(true);

  const fetchFees = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (statusFilter && statusFilter !== "All") params.append("status", statusFilter);

      const res = await fetch(`/api/fees?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (json.data.feeLogs) setFeeLogs(json.data.feeLogs);
          if (json.data.stats) setStats(json.data.stats);
        }
      }
    } catch (err) {
      console.error("Failed to load fees:", err);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchFees();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchFees]);

  const handleCollectSuccess = () => {
    fetchFees();
  };

  const handleExportFeesCSV = () => {
    exportToCsv(
      "EduLeap_Fee_Ledger",
      [
        { label: "Roll No", key: "rollNo" },
        { label: "Student Name", key: "studentName" },
        { label: "Batch", key: "batch" },
        { label: "Total Course Fee", key: "totalFee" },
        { label: "Amount Paid", key: "paidFee" },
        { label: "Pending Dues", key: "pendingFee" },
        { label: "Payment Status", key: "status" },
      ],
      feeLogs
    );
  };

  const handleSendFeeAlertWhatsApp = (item) => {
    const text = encodeURIComponent(
      `Dear Parent of ${item.studentName} (${item.rollNo}),\n\nThis is a friendly reminder from EduLeap Coaching Academy regarding the pending fee installment of ${item.pendingFee} for ${item.batch}.\n\nPlease remit the balance at your earliest convenience to ensure uninterrupted access to test series and classes.\n\nThank you,\nEduLeap Accounts Desk`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Fee Collection Desk & Ledger</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Track student fee installments, issue official receipts, and manage overdue alerts
          </p>
        </div>

        <Button variant="success" onClick={() => setIsFeeModalOpen(true)} className="gap-2">
          <CreditCard size={16} />
          <span>Collect Fee & Issue Receipt</span>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-[#10B981]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Total Fee Collected (Aug)</span>
            <h3 className="text-2xl font-extrabold text-[#10B981] mt-2">{stats.totalCollected}</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">82% of total target achieved</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#F59E0B]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Pending Installments</span>
            <h3 className="text-2xl font-extrabold text-[#F59E0B] mt-2">{stats.pendingInstallments}</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Due within next 15 days</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#EF4444]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Overdue Accounts</span>
            <h3 className="text-2xl font-extrabold text-[#EF4444] mt-2">{stats.overdueAccounts}</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Requires WhatsApp reminder dispatch</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Search */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <Input
              type="text"
              placeholder="Search by student name or roll number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#F8FAFC]"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A]">
              <Filter size={14} className="text-[#2563EB]" />
              <span>Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent focus:outline-none text-xs font-bold text-[#2563EB]"
              >
                <option value="All">All Statuses</option>
                <option value="Paid">Paid</option>
                <option value="Partial">Partial</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>

            <Button variant="outline" size="sm" onClick={handleExportFeesCSV} className="gap-1.5">
              <Download size={14} />
              <span>Export CSV</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Fee Records Table */}
      <Card className="overflow-hidden">
        {loading && feeLogs.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-[#10B981]" />
            <p className="text-xs text-[#64748B] font-semibold">Loading fee ledger records from database...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll No</TableHead>
                <TableHead>Student & Batch</TableHead>
                <TableHead>Total Course Fee</TableHead>
                <TableHead>Amount Paid</TableHead>
                <TableHead>Pending Dues</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feeLogs.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Badge variant="default">{item.rollNo}</Badge>
                  </TableCell>

                  <TableCell>
                    <p className="font-bold text-[#0F172A]">{item.studentName}</p>
                    <p className="text-[11px] text-[#64748B]">{item.batch}</p>
                  </TableCell>

                  <TableCell className="font-bold">{item.totalFee}</TableCell>
                  <TableCell className="font-bold text-[#10B981]">{item.paidFee}</TableCell>
                  <TableCell className="font-bold text-[#EF4444]">{item.pendingFee}</TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        item.status === "Paid"
                          ? "success"
                          : item.status === "Partial"
                          ? "warning"
                          : "destructive"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-center">
                    {item.status === "Overdue" ? (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleSendFeeAlertWhatsApp(item)}
                        className="gap-1.5"
                      >
                        <Send size={12} />
                        <span>Send Alert</span>
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedReceipt(item)}
                        className="gap-1.5"
                      >
                        <Receipt size={12} />
                        <span>Receipt</span>
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <FeeModal
        isOpen={isFeeModalOpen}
        onClose={() => setIsFeeModalOpen(false)}
        onCollectSuccess={handleCollectSuccess}
      />

      <ReceiptModal
        isOpen={!!selectedReceipt}
        onClose={() => setSelectedReceipt(null)}
        feeRecord={selectedReceipt}
      />
    </div>
  );
}

