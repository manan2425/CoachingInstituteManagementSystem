"use client";

import { useState } from "react";
import { 
  CreditCard, 
  Search, 
  Filter, 
  Send, 
  Receipt
} from "lucide-react";
import FeeModal from "@/components/modals/FeeModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

const feeLogs = [
  { id: 1, rollNo: "EL-4082", studentName: "Aarav Sharma", batch: "JEE Mastermind 2026", totalFee: "₹65,000", paidFee: "₹65,000", pendingFee: "₹0", status: "Paid", receiptNo: "RCT-99120" },
  { id: 2, rollNo: "EL-4083", studentName: "Ananya Roy", batch: "NEET Super 30", totalFee: "₹75,000", paidFee: "₹40,000", pendingFee: "₹35,000", status: "Partial", receiptNo: "RCT-98110" },
  { id: 3, rollNo: "EL-3990", studentName: "Isha Malhotra", batch: "NEET Super 30", totalFee: "₹75,000", paidFee: "₹25,000", pendingFee: "₹50,000", status: "Overdue", receiptNo: "RCT-92100" },
  { id: 4, rollNo: "EL-4078", studentName: "Priya Nair", batch: "Class 12 Boards", totalFee: "₹30,000", paidFee: "₹15,000", pendingFee: "₹15,000", status: "Overdue", receiptNo: "RCT-94420" },
  { id: 5, rollNo: "EL-4080", studentName: "Rohan Verma", batch: "Class 10 Foundation", totalFee: "₹45,000", paidFee: "₹45,000", pendingFee: "₹0", status: "Paid", receiptNo: "RCT-97001" },
];

export default function FeesPage() {
  const [isFeeModalOpen, setIsFeeModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredLogs = feeLogs.filter((item) => {
    const matchesSearch =
      item.studentName.toLowerCase().includes(search.toLowerCase()) ||
      item.rollNo.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
            <h3 className="text-2xl font-extrabold text-[#10B981] mt-2">₹18,40,000</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">82% of total target achieved</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#F59E0B]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Pending Installments</span>
            <h3 className="text-2xl font-extrabold text-[#F59E0B] mt-2">₹3,20,000</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Due within next 15 days</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#EF4444]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Overdue Accounts</span>
            <h3 className="text-2xl font-extrabold text-[#EF4444] mt-2">14 Students</h3>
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
          </div>
        </CardContent>
      </Card>

      {/* Fee Records Table */}
      <Card className="overflow-hidden">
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
            {filteredLogs.map((item) => (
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
                    <Button variant="default" size="sm" className="gap-1.5">
                      <Send size={12} />
                      <span>Send Alert</span>
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Receipt size={12} />
                      <span>Receipt</span>
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <FeeModal
        isOpen={isFeeModalOpen}
        onClose={() => setIsFeeModalOpen(false)}
      />
    </div>
  );
}
