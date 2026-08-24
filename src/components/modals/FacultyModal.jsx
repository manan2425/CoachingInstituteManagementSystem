"use client";

import { useState } from "react";
import { 
  GraduationCap, 
  X, 
  Plus, 
  CheckCircle2, 
  Phone, 
  Mail, 
  BookOpen, 
  Loader2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function FacultyModal({ isOpen, onClose, onFacultyAdded }) {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("Senior Faculty Mentor");
  const [subject, setSubject] = useState("Physics (IIT-JEE & NEET)");
  const [experience, setExperience] = useState("8+ Years Experience");
  const [phone, setPhone] = useState("+91 98");
  const [email, setEmail] = useState("");
  const [batches, setBatches] = useState("JEE Mastermind 2026");
  const [hours, setHours] = useState("24 hrs / week");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name,
        title,
        subject,
        experience,
        phone,
        email: email || `${name.toLowerCase().replace(/\s+/g, ".")}@eduleap.edu`,
        batches: batches.split(",").map((b) => b.trim()),
        hours,
        rating: "4.9",
        color: "#2563EB",
      };

      const res = await fetch("/api/faculty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const json = await res.json();
        setIsSuccess(true);
        if (onFacultyAdded) {
          onFacultyAdded(json.data || payload);
        }
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
          setName("");
        }, 1200);
      }
    } catch (err) {
      console.error("Add faculty error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E2E8F0] animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#2563EB] text-white">
              <GraduationCap size={18} />
            </div>
            <div>
              <h3 className="font-extrabold text-[#0F172A] text-base">Onboard New Faculty / Educator</h3>
              <p className="text-xs text-[#64748B]">Add teacher profile, subjects, and batch allocations</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#E2E8F0] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-[#10B981]/15 text-[#10B981] mx-auto flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <h4 className="font-extrabold text-base text-[#0F172A]">Educator Added Successfully!</h4>
            <p className="text-xs text-[#64748B]">Faculty member is registered to the directory and batch schedules.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Educator Full Name *</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Dr. Rajesh Verma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="font-bold text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Designation / Title</label>
                <Input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Teaching Subject *</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Mathematics & Calculus"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="font-semibold text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Experience Years</label>
                <Input
                  type="text"
                  required
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Phone Number *</label>
                <Input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="font-bold text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Email Address</label>
                <Input
                  type="email"
                  placeholder="faculty@eduleap.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#0F172A] block mb-1">Assigned Batches (Comma Separated)</label>
              <Input
                type="text"
                required
                value={batches}
                onChange={(e) => setBatches(e.target.value)}
                className="text-xs font-semibold text-[#2563EB]"
              />
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-end gap-2.5">
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="default" size="sm" disabled={loading} className="gap-1.5">
                {loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Adding...</span>
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    <span>Add Educator</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
