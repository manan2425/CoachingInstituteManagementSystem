"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  Receipt, 
  Plus, 
  Search, 
  Filter, 
  TrendingDown, 
  TrendingUp, 
  CreditCard, 
  DollarSign, 
  Building2,
  Download,
  Loader2 
} from "lucide-react";
import ExpenseModal from "@/components/modals/ExpenseModal";
import { exportToCsv } from "@/lib/export-utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState({
    grossRevenue: "₹18,40,000",
    totalExpenses: "₹2,56,700",
    netSurplus: "₹15,83,300",
    profitMargin: "86.0%",
  });
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchExpenses = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (categoryFilter && categoryFilter !== "All") params.append("category", categoryFilter);

      const res = await fetch(`/api/expenses?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (json.data.expenses) setExpenses(json.data.expenses);
          if (json.data.stats) setStats(json.data.stats);
        }
      }
    } catch (err) {
      console.error("Failed to load expenses:", err);
    } finally {
      setLoading(false);
    }
  }, [search, categoryFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchExpenses();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchExpenses]);

  const handleAddExpense = async (newExp) => {
    try {
      const res = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newExp.title,
          category: newExp.category,
          payee: newExp.payee,
          amount: Number(newExp.amount.replace(/[^0-9.-]+/g, "")),
          paymentMethod: newExp.paymentMethod,
        }),
      });
      if (res.ok) {
        fetchExpenses();
      }
    } catch (err) {
      console.error("Add expense error:", err);
    }
  };

  const handleExportExpensesCSV = () => {
    exportToCsv(
      "EduLeap_Expense_Ledger",
      [
        { label: "Voucher #", key: "receiptNo" },
        { label: "Particulars", key: "title" },
        { label: "Date", key: "date" },
        { label: "Category", key: "category" },
        { label: "Payee", key: "payee" },
        { label: "Payment Mode", key: "paymentMethod" },
        { label: "Amount (₹)", key: "amount" },
      ],
      expenses
    );
  };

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
              <h3 className="text-2xl font-extrabold text-[#10B981]">{stats.grossRevenue}</h3>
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
              <h3 className="text-2xl font-extrabold text-[#EF4444]">{stats.totalExpenses}</h3>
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
              <h3 className="text-2xl font-extrabold text-[#2563EB]">{stats.netSurplus}</h3>
              <Badge variant="default">{stats.profitMargin} Margin</Badge>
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

            <Button variant="outline" size="sm" onClick={handleExportExpensesCSV} className="gap-1.5">
              <Download size={14} />
              <span>Export CSV</span>
            </Button>
          </div>

        </CardContent>
      </Card>

      {/* Expense Table */}
      <Card className="overflow-hidden">
        {loading && expenses.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-[#EF4444]" />
            <p className="text-xs text-[#64748B] font-semibold">Loading expenses ledger...</p>
          </div>
        ) : (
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
              {expenses.map((exp) => (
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
        )}
      </Card>

      <ExpenseModal
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        onAddExpense={handleAddExpense}
      />
    </div>
  );
}
