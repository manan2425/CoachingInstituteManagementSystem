"use client";

import { useState } from "react";
import { UserCheck, User, Phone, Mail, Calendar, CheckCircle2 } from "lucide-react";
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

export default function InquiryModal({ isOpen, onClose, onAddInquiry }) {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    currentSchool: "",
    targetCourse: "IIT-JEE Advanced (2 Year)",
    leadSource: "Walk-in Desk",
    followUpDate: "2026-08-15",
    remarks: "Parent requested demo class for Organic Chemistry",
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
      if (onAddInquiry) {
        onAddInquiry({
          id: Date.now(),
          ...formData,
          status: "New Inquiry",
          date: new Date().toLocaleDateString(),
        });
      }
      setSubmitted(false);
      onClose();
    }, 700);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
              <UserCheck size={20} />
            </div>
            <div>
              <DialogTitle>Log Walk-in / Inquiry Lead</DialogTitle>
              <DialogDescription>
                Register prospective student lead & schedule counseling follow-up
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 my-2">
          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <h4 className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">Prospective Student Info</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Student Name *</label>
                <div className="relative">
                  <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <Input
                    type="text"
                    name="studentName"
                    required
                    placeholder="e.g. Ishan Verma"
                    value={formData.studentName}
                    onChange={handleChange}
                    className="pl-8 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Current School / Class *</label>
                <Input
                  type="text"
                  name="currentSchool"
                  placeholder="e.g. DPS Sector 30 (Class 10)"
                  value={formData.currentSchool}
                  onChange={handleChange}
                />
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
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Contact Phone *</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <Input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98765 11223"
                    value={formData.phone}
                    onChange={handleChange}
                    className="pl-8 font-bold"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <h4 className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider">Target Stream & Follow-up</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Interested Stream *</label>
                <select
                  name="targetCourse"
                  value={formData.targetCourse}
                  onChange={handleChange}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#0F172A] focus:outline-none"
                >
                  <option>IIT-JEE Advanced (2 Year)</option>
                  <option>NEET Medical Achievers</option>
                  <option>Class 10 Foundation (CBSE/ICSE)</option>
                  <option>Class 12 Boards Crash Course</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Inquiry Source</label>
                <select
                  name="leadSource"
                  value={formData.leadSource}
                  onChange={handleChange}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none"
                >
                  <option>Walk-in Desk</option>
                  <option>Website Inquiry</option>
                  <option>Parent Recommendation</option>
                  <option>Social Media Ad</option>
                  <option>Newspaper / Pamphlet</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Follow-up Call Date</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#2563EB]" />
                  <Input
                    type="date"
                    name="followUpDate"
                    value={formData.followUpDate}
                    onChange={handleChange}
                    className="pl-8 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Counseling Note</label>
                <Input
                  type="text"
                  name="remarks"
                  placeholder="Demo class required..."
                  value={formData.remarks}
                  onChange={handleChange}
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
                  <CheckCircle2 size={16} className="animate-bounce" />
                  <span>Logging Inquiry...</span>
                </>
              ) : (
                <span>Register Inquiry</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
