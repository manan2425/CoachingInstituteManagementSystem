"use client";

import { useState } from "react";
import { User, Phone, Mail, CheckCircle2 } from "lucide-react";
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

export default function AdmissionModal({ isOpen, onClose, onAddStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    gender: "Male",
    phone: "",
    email: "",
    parentName: "",
    parentPhone: "",
    course: "IIT-JEE Advanced",
    batch: "JEE Mastermind 2026",
    feeAmount: "65000",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      if (onAddStudent) {
        onAddStudent({
          ...formData,
          rollNo: `EL-${Math.floor(1000 + Math.random() * 9000)}`,
          admissionDate: new Date().toISOString().split("T")[0],
          feeStatus: "Paid",
        });
      }
      setSubmitted(false);
      onClose();
    }, 800);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>New Student Admission</DialogTitle>
          <DialogDescription>
            Register a new student into EduLeap coaching program
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 my-2">
          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <h4 className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">Student Profile</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Full Name *</label>
                <div className="relative">
                  <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <Input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Aarav Mehta"
                    value={formData.name}
                    onChange={handleChange}
                    className="pl-8"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Student Phone *</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <Input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="pl-8"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Email Address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <Input
                    type="email"
                    name="email"
                    placeholder="aarav@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="pl-8"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <h4 className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider">Batch & Parent Details</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Course Stream *</label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                >
                  <option>IIT-JEE Advanced (2 Year)</option>
                  <option>NEET Medical Achievers</option>
                  <option>Class 10 Foundation (CBSE/ICSE)</option>
                  <option>Class 12 Physics & Maths Crash Course</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Assigned Batch *</label>
                <select
                  name="batch"
                  value={formData.batch}
                  onChange={handleChange}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                >
                  <option>JEE Mastermind 2026 (Morning)</option>
                  <option>NEET Super 30 (Evening)</option>
                  <option>Foundation Class 10 Batch B</option>
                  <option>Class 12 Boards Rankers</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Parent Name *</label>
                <Input
                  type="text"
                  name="parentName"
                  required
                  placeholder="Guardian Name"
                  value={formData.parentName}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Annual Fee (₹)</label>
                <Input
                  type="number"
                  name="feeAmount"
                  value={formData.feeAmount}
                  onChange={handleChange}
                  className="font-bold"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="default" disabled={submitted} className="gap-2">
              {submitted ? (
                <>
                  <CheckCircle2 size={14} className="animate-bounce" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Complete Admission</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
