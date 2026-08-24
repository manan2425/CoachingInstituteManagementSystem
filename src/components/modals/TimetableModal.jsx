"use client";

import { useState, useEffect } from "react";
import { 
  Clock, 
  X, 
  Plus, 
  CheckCircle2, 
  MapPin, 
  GraduationCap, 
  Loader2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TimetableModal({ isOpen, onClose, defaultDay, defaultTimeSlot, onSlotSaved }) {
  const [day, setDay] = useState("Monday");
  const [timeSlot, setTimeSlot] = useState("09:00 AM - 10:30 AM");
  const [batch, setBatch] = useState("JEE Mastermind 2026");
  const [subject, setSubject] = useState("");
  const [faculty, setFaculty] = useState("Prof. H.C. Verma");
  const [room, setRoom] = useState("Smart Room 101");
  const [status, setStatus] = useState("Upcoming");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (defaultDay) setDay(defaultDay);
    if (defaultTimeSlot) setTimeSlot(defaultTimeSlot);
  }, [defaultDay, defaultTimeSlot, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        day,
        timeSlot,
        batch,
        subject,
        faculty,
        room,
        status,
      };

      const res = await fetch("/api/timetable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const json = await res.json();
        setIsSuccess(true);
        if (onSlotSaved) {
          onSlotSaved(json.data || payload);
        }
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
          setSubject("");
        }, 1200);
      }
    } catch (err) {
      console.error("Save timetable error:", err);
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
              <Clock size={18} />
            </div>
            <div>
              <h3 className="font-extrabold text-[#0F172A] text-base">Schedule Lecture Slot</h3>
              <p className="text-xs text-[#64748B]">Assign subject, faculty, and room to weekly timetable</p>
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
            <h4 className="font-extrabold text-base text-[#0F172A]">Lecture Slot Assigned!</h4>
            <p className="text-xs text-[#64748B]">Timetable schedule has been updated successfully.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Day of Week</label>
                <select
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
                >
                  <option>Monday</option>
                  <option>Tuesday</option>
                  <option>Wednesday</option>
                  <option>Thursday</option>
                  <option>Friday</option>
                  <option>Saturday</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Time Slot Window</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#2563EB] focus:outline-none"
                >
                  <option>09:00 AM - 10:30 AM</option>
                  <option>11:00 AM - 12:30 PM</option>
                  <option>02:00 PM - 03:30 PM</option>
                  <option>04:30 PM - 06:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#0F172A] block mb-1">Subject & Topic Name *</label>
              <Input
                type="text"
                required
                placeholder="e.g. Physics - Rotational Dynamics"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="font-bold text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Target Batch</label>
                <select
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
                >
                  <option>JEE Mastermind 2026</option>
                  <option>NEET Super 30</option>
                  <option>Class 10 Foundation</option>
                  <option>Class 12 Boards Rankers</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Assigned Faculty Mentor</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Prof. H.C. Verma"
                  value={faculty}
                  onChange={(e) => setFaculty(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Classroom Venue</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Smart Room 101"
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  className="text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
                >
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                </select>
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
                    <span>Assigning...</span>
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    <span>Save Lecture Slot</span>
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
