"use client";

import { useState } from "react";
import { CreditCard, CheckCircle2, Receipt, Search, Download, Printer, QrCode, Send } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";

export default function FeeModal({ isOpen, onClose, onFeeCollected }) {
  const [studentRoll, setStudentRoll] = useState("EL-4082");
  const [amount, setAmount] = useState("15000");
  const [paymentMode, setPaymentMode] = useState("UPI / GPay / PhonePe");
  const [remarks, setRemarks] = useState("Quarterly installment for NEET Batch A");
  const [isSuccess, setIsSuccess] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState("");

  const handleCollect = async (e) => {
    e.preventDefault();
    const generatedReceipt = `ED-RCT-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceiptNumber(generatedReceipt);
    try {
      await fetch("/api/fees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentRoll,
          amount: Number(amount),
          paymentMethod: paymentMode.includes("UPI") ? "UPI" : paymentMode.includes("Cash") ? "Cash" : "Bank Transfer",
          remarks,
        }),
      });
    } catch (err) {
      console.error("Fee collect error:", err);
    }
    setIsSuccess(true);
    if (onFeeCollected) {
      onFeeCollected({
        rollNo: studentRoll,
        amount,
        paymentMode,
        date: new Date().toLocaleDateString(),
      });
    }
  };


  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `Dear Parent,\n\nOfficial Fee Payment Receipt from EduLeap Coaching Academy:\nStudent Roll No: ${studentRoll}\nAmount Paid: ₹${amount}\nPayment Mode: ${paymentMode}\nDate: ${new Date().toLocaleDateString()}\n\nThank you for choosing EduLeap Academy.`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const upiQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(
    `upi://pay?pa=eduleap@okaxis&pn=EduLeapAcademy&am=${amount}&cu=INR`
  )}`;

  return (
    <Dialog open={isOpen} onOpenChange={handleReset}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Fee Collection Desk & Receipt Generator</DialogTitle>
          <DialogDescription>
            Record student tuition fees and generate instant receipt
          </DialogDescription>
        </DialogHeader>

        {!isSuccess ? (
          <form onSubmit={handleCollect} className="space-y-4 my-2">
            <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Select Student (Roll No / Name) *</label>
                <select
                  value={studentRoll}
                  onChange={(e) => setStudentRoll(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                >
                  <option value="EL-4082">EL-4082 - Ananya Sharma (NEET Mastermind Batch)</option>
                  <option value="EL-3109">EL-3109 - Rohan Verma (IIT-JEE Super 30)</option>
                  <option value="EL-9921">EL-9921 - Priya Nair (Class 10 Foundation)</option>
                  <option value="EL-5520">EL-5520 - Kshitij Gupta (Class 12 Physics)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#0F172A] block mb-1">Fee Amount Received (₹) *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-extrabold text-xs text-[#2563EB]">₹</span>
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
                  <label className="text-xs font-semibold text-[#0F172A] block mb-1">Payment Method</label>
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                  >
                    <option>UPI / GPay / PhonePe</option>
                    <option>Net Banking / NEFT</option>
                    <option>Credit / Debit Card</option>
                    <option>Cash Receipt</option>
                  </select>
                </div>
              </div>

              {/* Front-Desk Scan-to-Pay UPI QR Code */}
              {paymentMode.includes("UPI") && (
                <div className="p-3 bg-white rounded-xl border border-[#E2E8F0] flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={upiQrUrl}
                    alt="UPI Scan QR"
                    className="w-24 h-24 rounded-lg border border-[#E2E8F0]"
                  />

                  <div className="space-y-1">
                    <Badge variant="success">Front Desk Scan-To-Pay</Badge>
                    <h5 className="font-bold text-xs text-[#0F172A]">Instant GPay / PhonePe UPI QR</h5>
                    <p className="text-[11px] text-[#64748B]">Scan with any UPI App to collect ₹{amount}</p>
                    <span className="text-[10px] font-mono text-[#2563EB] font-bold block">UPI ID: eduleap@okaxis</span>
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Transaction Note / Period</label>
                <Input
                  type="text"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="e.g. August 2026 Monthly Installment"
                />
              </div>
            </div>

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={handleReset}>
                Cancel
              </Button>
              <Button type="submit" variant="success" className="gap-2">
                <CreditCard size={14} />
                <span>Process Payment ₹{amount}</span>
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="space-y-4 my-2">
            <div className="p-3.5 bg-[#10B981]/10 rounded-xl border border-[#10B981]/30 flex items-center gap-3">
              <CheckCircle2 size={24} className="text-[#10B981] shrink-0" />
              <div>
                <h4 className="font-extrabold text-[#0F172A] text-xs">Payment Processed Successfully!</h4>
                <p className="text-[11px] text-[#64748B]">Receipt #{receiptNumber || "ED-RCT-100482"} generated.</p>
              </div>
            </div>


            <div className="p-4 bg-white rounded-xl border-2 border-dashed border-[#E2E8F0] space-y-3">
              <div className="flex justify-between items-start border-b border-[#E2E8F0] pb-2.5">
                <div>
                  <h5 className="font-extrabold text-[#2563EB] text-sm">EduLeap Coaching Institute</h5>
                  <p className="text-[11px] text-[#64748B]">Official Tuition Fee Receipt</p>
                </div>
                <Receipt size={22} className="text-[#4F46E5]" />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[#64748B] block text-[10px]">Student Roll No:</span>
                  <span className="font-bold text-[#0F172A]">{studentRoll}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block text-[10px]">Payment Mode:</span>
                  <span className="font-bold text-[#0F172A]">{paymentMode}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block text-[10px]">Date:</span>
                  <span className="font-bold text-[#0F172A]">{new Date().toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block text-[10px]">Amount Paid:</span>
                  <span className="font-extrabold text-[#10B981] text-sm">₹{amount}</span>
                </div>
              </div>
            </div>

            <DialogFooter className="justify-between sm:justify-between flex-row">
              <div className="flex gap-2 flex-wrap">
                <Button variant="success" size="sm" onClick={handleShareWhatsApp} className="gap-1.5 bg-[#25D366] hover:bg-[#128C7E] text-white">
                  <Send size={14} />
                  <span>WhatsApp Receipt</span>
                </Button>
                <Button variant="outline" size="sm" onClick={() => window.print()} className="gap-1.5">
                  <Printer size={14} />
                  <span>Print</span>
                </Button>
              </div>
              <Button variant="default" size="sm" onClick={handleReset}>
                Done
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
