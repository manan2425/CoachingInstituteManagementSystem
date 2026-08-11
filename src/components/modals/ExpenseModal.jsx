"use client";

import { useState } from "react";
import { Receipt, CheckCircle2 } from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ExpenseModal({ isOpen, onClose, onAddExpense }) {
  const [title, setTitle] = useState("Faculty Monthly Honorarium");
  const [category, setCategory] = useState("Faculty Payout");
  const [amount, setAmount] = useState("45000");
  const [payee, setPayee] = useState("Prof. H.C. Verma");
  const [paymentMethod, setPaymentMethod] = useState("Bank Transfer / NEFT");
  const [date, setDate] = useState("2026-08-10");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      if (onAddExpense) {
        onAddExpense({
          id: Date.now(),
          title,
          category,
          amount: `₹${Number(amount).toLocaleString()}`,
          payee,
          paymentMethod,
          date,
          receiptNo: `EXP-${Math.floor(10000 + Math.random() * 90000)}`,
        });
      }
      setSubmitted(false);
      onClose();
    }, 600);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#EF4444]/10 text-[#EF4444]">
              <Receipt size={20} />
            </div>
            <div>
              <DialogTitle>Log Operational Expense</DialogTitle>
              <DialogDescription>
                Record institute expenditures, faculty payouts, and facility bills
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 my-2">
          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <div>
              <label className="text-xs font-semibold text-[#0F172A] block mb-1">Expense Title / Particulars *</label>
              <Input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Smart Board Maintenance & Electric Bill"
                className="font-bold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#0F172A] focus:outline-none"
                >
                  <option>Faculty Payout</option>
                  <option>Campus Rent & Utilities</option>
                  <option>Printing & DPP Material</option>
                  <option>Lab Equipment & Software</option>
                  <option>Marketing & Pamphlets</option>
                  <option>Staff Welfare & Miscellaneous</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Amount (₹) *</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-extrabold text-xs text-[#EF4444]">₹</span>
                  <Input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-7 font-bold text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Paid To / Payee *</label>
                <Input
                  type="text"
                  required
                  value={payee}
                  onChange={(e) => setPayee(e.target.value)}
                  placeholder="Vendor or Faculty Name"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Payment Mode</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none"
                >
                  <option>Bank Transfer / NEFT</option>
                  <option>UPI / GPay Business</option>
                  <option>Cheque Payment</option>
                  <option>Petty Cash</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#0F172A] block mb-1">Transaction Date</label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="font-bold"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="destructive" disabled={submitted} className="gap-2">
              {submitted ? (
                <>
                  <CheckCircle2 size={16} className="animate-bounce" />
                  <span>Logging Expense...</span>
                </>
              ) : (
                <span>Confirm Expense Payout</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
