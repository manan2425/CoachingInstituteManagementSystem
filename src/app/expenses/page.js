"use client";

import { useState } from "react";
import { 
  Receipt, 
  Plus, 
  Search, 
  Filter, 
  TrendingDown, 
  TrendingUp, 
  CreditCard, 
  DollarSign, 
  Building2 
} from "lucide-react";
import ExpenseModal from "@/components/modals/ExpenseModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

const initialExpenses = [
  { id: 1, receiptNo: "EXP-98101", title: "Faculty Honorarium - Prof. H.C. Verma", category: "Faculty Payout", amount: "₹65,000", payee: "Prof. H.C. Verma", paymentMethod: "Bank Transfer", date: "05 Aug 2026" },
  { id: 2, receiptNo: "EXP-98102", title: "Monthly Campus Rent - Sector 62 Main Building", category: "Campus Rent & Utilities", amount: "₹1,20,000", payee: "Noida Sector 62 Complex", paymentMethod: "NEFT", date: "01 Aug 2026" },
  { id: 3, receiptNo: "EXP-98103", title: "Printing 500 Copies of JEE Advanced Module Books", category: "Printing & DPP Material", amount: "₹38,500", payee: "Express Press Printers", paymentMethod: "UPI GPay", date: "04 Aug 2026" },
  { id: 4, receiptNo: "EXP-98104", title: "Electricity & High-Speed Optical Fiber Internet", category: "Campus Rent & Utilities", amount: "₹18,200", payee: "NPCL Electric", paymentMethod: "Net Banking", date: "06 Aug 2026" },
  { id: 5, receiptNo: "EXP-98105", title: "Digital Pamphlets & Facebook/Instagram Local Ads", category: "Marketing & Pamphlets", amount: "₹15,000", payee: "Meta Ads", paymentMethod: "Credit Card", date: "07 Aug 2026" },
];

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const handleAddExpense = (newExp) => {
    setExpenses((prev) => [newExp, ...prev]);
  };

  const filteredExpenses = expenses.filter((e) => {
    const matchesSearch =
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.receiptNo.toLowerCase().includes(search.toLowerCase()) ||
      e.payee.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "All" || e.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Institute Expenses & Financial Ledger</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Log operational costs, faculty payouts, campus rent, and track net monthly profit margins
          </p>
        </div>

        <Button variant="destructive" onClick={() => setIsExpenseModalOpen(true)} className="gap-2">
          <Plus size={16} />
          <span>Log New Expense</span>
        </Button>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-[#10B981]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Gross Fee Revenue (August)</span>
            <div className="mt-2 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#10B981]">₹18,40,000</h3>
              <Badge variant="success" className="gap-1">
                <TrendingUp size={11} /> +12.4%
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] mt-1 font-medium">82% collected from students</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#EF4444]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Operational Expenditures</span>
            <div className="mt-2 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#EF4444]">₹2,56,700</h3>
              <Badge variant="destructive" className="gap-1">
                <TrendingDown size={11} /> -3.1%
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Faculty pay, rent & printing</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#2563EB]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Net Operating Surplus</span>
            <div className="mt-2 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#2563EB]">₹15,83,300</h3>
              <Badge variant="default">86.0% Margin</Badge>
            </div>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Healthy financial balance</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <Input
              type="text"
              placeholder="Search expenses by title, payee, or voucher number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#F8FAFC]"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A]">
              <Filter size={14} className="text-[#2563EB]" />
              <span>Category:</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-transparent focus:outline-none text-xs font-bold text-[#2563EB]"
              >
                <option value="All">All Categories</option>
                <option value="Faculty Payout">Faculty Payout</option>
                <option value="Campus Rent & Utilities">Campus Rent & Utilities</option>
                <option value="Printing & DPP Material">Printing & DPP Material</option>
                <option value="Marketing & Pamphlets">Marketing & Pamphlets</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Expense Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Voucher #</TableHead>
              <TableHead>Particulars & Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Paid To (Payee)</TableHead>
              <TableHead>Payment Mode</TableHead>
              <TableHead className="text-right">Amount (₹)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredExpenses.map((exp) => (
              <TableRow key={exp.id}>
                <TableCell>
                  <Badge variant="outline">{exp.receiptNo}</Badge>
                </TableCell>

                <TableCell>
                  <p className="font-bold text-xs text-[#0F172A]">{exp.title}</p>
                  <p className="text-[10px] text-[#64748B]">Date: {exp.date}</p>
                </TableCell>

                <TableCell>
                  <Badge variant="default">{exp.category}</Badge>
                </TableCell>

                <TableCell className="text-xs font-semibold text-[#0F172A]">{exp.payee}</TableCell>

                <TableCell className="text-xs text-[#64748B]">{exp.paymentMethod}</TableCell>

                <TableCell className="text-right font-extrabold text-[#EF4444]">
                  {exp.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <ExpenseModal
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        onAddExpense={handleAddExpense}
      />
    </div>
  );
}
