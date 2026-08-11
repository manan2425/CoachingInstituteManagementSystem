"use client";

import { Printer, X, MapPin, Phone, User, GraduationCap, QrCode } from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function StudentIdCardModal({ isOpen, onClose, student }) {
  if (!student) return null;

  const handlePrint = () => {
    window.print();
  };

  const name = student.name || "Aarav Sharma";
  const rollNo = student.rollNo || "EL-4082";
  const batch = student.batch || "JEE Mastermind 2026";
  const course = student.course || "IIT-JEE Advanced";
  const phone = student.phone || "+91 98765 43210";
  const parentName = student.parentName || "Ramesh Sharma";
  const parentPhone = student.parentPhone || "+91 98111 22334";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
              <GraduationCap size={20} />
            </div>
            <div>
              <DialogTitle>Coaching Student ID Badge</DialogTitle>
              <DialogDescription>
                Official printable identity card for front-desk attendance & entry
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Printable ID Card Container */}
        <div className="p-4 flex justify-center my-2">
          <div className="w-[320px] bg-gradient-to-b from-[#2563EB] via-white to-white border-2 border-[#2563EB] rounded-2xl shadow-xl overflow-hidden text-[#0F172A]">
            {/* Header / Brand */}
            <div className="p-4 text-center text-white">
              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-1">
                Official Tuition Card
              </div>
              <h3 className="font-extrabold text-lg tracking-tight leading-tight">EduLeap Coaching Academy</h3>
              <p className="text-[10px] text-blue-100 font-medium">Sector 62, Main Campus • Session 2026-27</p>
            </div>

            {/* Photo & Roll No Body */}
            <div className="p-4 pt-2 text-center space-y-3 bg-white">
              <div className="relative inline-block">
                <Avatar className="h-20 w-20 border-4 border-white shadow-md mx-auto rounded-2xl">
                  <AvatarFallback className="bg-[#2563EB] text-white font-extrabold text-2xl rounded-2xl">
                    {name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <Badge variant="default" className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px]">
                  {rollNo}
                </Badge>
              </div>

              <div>
                <h4 className="font-extrabold text-base text-[#0F172A] mt-1">{name}</h4>
                <p className="text-xs font-bold text-[#2563EB]">{batch}</p>
                <p className="text-[11px] text-[#64748B]">{course}</p>
              </div>

              {/* Student & Parent Details */}
              <div className="bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0] space-y-1.5 text-[11px] text-left">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Student Phone:</span>
                  <span className="font-bold text-[#0F172A]">{phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Guardian:</span>
                  <span className="font-bold text-[#0F172A]">{parentName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Emergency Contact:</span>
                  <span className="font-bold text-[#2563EB]">{parentPhone}</span>
                </div>
              </div>

              {/* Barcode & Signature */}
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[#64748B]">
                  <QrCode size={24} className="text-[#0F172A]" />
                  <span className="text-[9px] font-mono font-bold">VERIFIED BADGE</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-[#64748B] block">AUTHORIZED BY</span>
                  <span className="text-[10px] font-bold text-[#2563EB]">Director Signature</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="default" onClick={handlePrint} className="gap-2">
            <Printer size={16} />
            <span>Print Student ID Badge</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
