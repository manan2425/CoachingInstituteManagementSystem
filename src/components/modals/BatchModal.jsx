"use client";

import { useState } from "react";
import { 
  Users, 
  X, 
  Plus, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  GraduationCap, 
  Loader2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function BatchModal({ isOpen, onClose, onBatchCreated }) {
  const [title, setTitle] = useState("");
  const [stream, setStream] = useState("IIT-JEE Advanced");
  const [faculty, setFaculty] = useState("Prof. H.C. Verma & Er. Amit Kumar");
  const [time, setTime] = useState("07:30 AM - 10:30 AM (Mon-Fri)");
  const [room, setRoom] = useState("Hall A (Smart Room 101)");
  const [capacity, setCapacity] = useState("45");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        title,
        stream,
        faculty,
        time,
        room,
        capacity: Number(capacity) || 40,
        enrolled: 0,
        status: "Active",
        badgeVariant: stream.includes("JEE") ? "default" : stream.includes("NEET") ? "ai" : "secondary",
        colorClass: stream.includes("JEE") ? "bg-[#2563EB]" : stream.includes("NEET") ? "bg-[#7C3AED]" : "bg-[#4F46E5]",
      };

      const res = await fetch("/api/batches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const json = await res.json();
        setIsSuccess(true);
        if (onBatchCreated) {
          onBatchCreated(json.data || payload);
        }
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
          setTitle("");
        }, 1200);
      }
    } catch (err) {
      console.error("Create batch error:", err);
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
              <Users size={18} />
            </div>
            <div>
              <h3 className="font-extrabold text-[#0F172A] text-base">Create New Coaching Batch</h3>
              <p className="text-xs text-[#64748B]">Set classroom capacity, timings, and faculty assignment</p>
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
            <h4 className="font-extrabold text-base text-[#0F172A]">Batch Created Successfully!</h4>
            <p className="text-xs text-[#64748B]">New classroom batch is active and ready for student admissions.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label className="text-xs font-bold text-[#0F172A] block mb-1">Batch Name / Title *</label>
              <Input
                type="text"
                required
                placeholder="e.g. JEE Rankers 2026 - Morning Batch"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="font-bold text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Stream / Program</label>
                <select
                  value={stream}
                  onChange={(e) => setStream(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
                >
                  <option>IIT-JEE Advanced</option>
                  <option>NEET Medical Achievers</option>
                  <option>Class 10 Foundation</option>
                  <option>Class 12 Boards Crash</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Total Seat Capacity *</label>
                <Input
                  type="number"
                  min="5"
                  max="150"
                  required
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  className="font-bold text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#0F172A] block mb-1">Assigned Faculty Mentor(s) *</label>
              <Input
                type="text"
                required
                placeholder="e.g. Prof. H.C. Verma & Dr. Rastogi"
                value={faculty}
                onChange={(e) => setFaculty(e.target.value)}
                className="font-semibold text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Class Schedule & Timings</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. 07:30 AM - 10:30 AM (Mon-Fri)"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Classroom / Room Venue</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Hall A (Smart Room 101)"
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-end gap-2.5">
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="default" size="sm" disabled={loading} className="gap-1.5">
                {loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Allocating...</span>
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    <span>Create Batch</span>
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
