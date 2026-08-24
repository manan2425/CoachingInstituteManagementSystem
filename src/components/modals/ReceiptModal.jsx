"use client";

import { 
  Receipt, 
  X, 
  Printer, 
  Send, 
  CheckCircle2, 
  Building2, 
  Download 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ReceiptModal({ isOpen, onClose, feeRecord }) {
  if (!isOpen || !feeRecord) return null;

  const receiptNumber = feeRecord.receiptNo || (feeRecord.rollNo ? `ED-RCT-${feeRecord.rollNo.replace(/\D/g, "") || "1002"}` : "ED-RCT-100201");
  const dateStr = feeRecord.date || "19 Aug 2026";


  const handlePrint = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `*EduLeap Coaching Academy - Official Fee Receipt*\n\n` +
      `Receipt No: ${receiptNumber}\n` +
      `Student Name: ${feeRecord.studentName} (${feeRecord.rollNo})\n` +
      `Batch: ${feeRecord.batch}\n` +
      `Amount Paid: ${feeRecord.paidFee}\n` +
      `Pending Dues: ${feeRecord.pendingFee}\n` +
      `Status: ${feeRecord.status}\n` +
      `Date: ${dateStr}\n\n` +
      `Thank you for your payment.`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E2E8F0] animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#10B981] text-white">
              <Receipt size={16} />
            </div>
            <div>
              <h3 className="font-extrabold text-[#0F172A] text-sm">Official Fee Receipt</h3>
              <p className="text-[11px] text-[#64748B]">Receipt #{receiptNumber}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#64748B] hover:bg-[#E2E8F0] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Printable Receipt Paper */}
        <div id="printable-receipt" className="p-6 space-y-4 text-xs font-sans">
          {/* Institute Watermark / Header */}
          <div className="text-center border-b border-dashed border-[#E2E8F0] pb-4">
            <div className="flex items-center justify-center gap-1.5 text-[#2563EB] font-extrabold text-base">
              <Building2 size={18} />
              <span>EduLeap Coaching Academy</span>
            </div>
            <p className="text-[10px] text-[#64748B] mt-0.5">Plot 14, Main Road, Sector 62, Noida, UP - 201301</p>
            <p className="text-[10px] text-[#64748B]">Official Helpline: +91 98111 22334 • info@eduleap.edu</p>
          </div>

          {/* Student & Receipt Meta */}
          <div className="grid grid-cols-2 gap-2 bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]">
            <div>
              <span className="text-[10px] text-[#64748B] uppercase font-bold block">Student Name</span>
              <span className="font-bold text-[#0F172A]">{feeRecord.studentName}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#64748B] uppercase font-bold block">Roll Number</span>
              <span className="font-bold text-[#2563EB]">{feeRecord.rollNo}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#64748B] uppercase font-bold block">Enrolled Batch</span>
              <span className="font-semibold text-[#0F172A]">{feeRecord.batch}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#64748B] uppercase font-bold block">Date of Issue</span>
              <span className="font-semibold text-[#0F172A]">{dateStr}</span>
            </div>
          </div>

          {/* Fee Calculation Ledger */}
          <div className="space-y-1.5 border border-[#E2E8F0] rounded-xl p-3.5">
            <div className="flex justify-between text-[#64748B]">
              <span>Total Course Tuition Fee</span>
              <span className="font-semibold text-[#0F172A]">{feeRecord.totalFee}</span>
            </div>
            <div className="flex justify-between text-[#10B981] font-bold">
              <span>Amount Paid (Received)</span>
              <span>{feeRecord.paidFee}</span>
            </div>
            <div className="h-[1px] bg-[#E2E8F0] my-1" />
            <div className="flex justify-between text-[#EF4444] font-bold">
              <span>Remaining Balance Due</span>
              <span>{feeRecord.pendingFee}</span>
            </div>
          </div>

          {/* Payment Status Tag */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-[#64748B]">Status:</span>
              <Badge
                variant={
                  feeRecord.status === "Paid"
                    ? "success"
                    : feeRecord.status === "Partial"
                    ? "warning"
                    : "destructive"
                }
              >
                {feeRecord.status}
              </Badge>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#64748B] block">Authorized Signature</span>
              <span className="text-xs font-serif font-bold text-[#0F172A]">EduLeap Accounts Desk</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between gap-2">
          <Button
            variant="success"
            size="sm"
            onClick={handleShareWhatsApp}
            className="bg-[#25D366] hover:bg-[#128C7E] text-white text-xs gap-1.5"
          >
            <Send size={13} />
            <span>Send on WhatsApp</span>
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint} className="gap-1.5 text-xs">
              <Printer size={13} />
              <span>Print Receipt</span>
            </Button>
            <Button variant="default" size="sm" onClick={onClose} className="text-xs">
              Done
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
