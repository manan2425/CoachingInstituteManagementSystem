"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  GraduationCap, 
  Plus, 
  CheckCircle2, 
  Sparkles, 
  Users, 
  Loader2 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TimetableModal from "@/components/modals/TimetableModal";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const timeSlots = ["09:00 AM - 10:30 AM", "11:00 AM - 12:30 PM", "02:00 PM - 03:30 PM", "04:30 PM - 06:00 PM"];

export default function TimetablePage() {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [timetable, setTimetable] = useState({});
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSlotForModal, setSelectedSlotForModal] = useState("09:00 AM - 10:30 AM");

  const fetchTimetable = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/timetable?day=${selectedDay}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setTimetable(json.data);
        }
      }
    } catch (err) {
      console.error("Failed to load timetable:", err);
    } finally {
      setLoading(false);
    }
  }, [selectedDay]);

  useEffect(() => {
    fetchTimetable();
  }, [fetchTimetable]);

  const handleOpenModalForSlot = (slot) => {
    setSelectedSlotForModal(slot);
    setIsModalOpen(true);
  };


  const daySchedule = timetable[selectedDay] || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Weekly Class Timetable Scheduler</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Manage daily lecture timetables, classroom venues, faculty schedules, and live class status
          </p>
        </div>

        <Button onClick={() => handleOpenModalForSlot("09:00 AM - 10:30 AM")} className="gap-2">
          <Plus size={16} />
          <span>Add Lecture Slot</span>
        </Button>
      </div>

      {/* Day Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {days.map((day) => (
          <Button
            key={day}
            variant={selectedDay === day ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedDay(day)}
            className="font-bold text-xs shrink-0"
          >
            <Calendar size={14} className="mr-1.5" />
            <span>{day}</span>
          </Button>
        ))}
      </div>

      {/* Daily Time Slot Schedule Cards */}
      <Card>
        <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-row items-center justify-between">
          <div>
            <CardTitle>{selectedDay} Lecture Schedule</CardTitle>
            <CardDescription>Timetable slots for Main Campus classrooms</CardDescription>
          </div>
          <Badge variant="default">Session 2026-27</Badge>
        </CardHeader>

        {loading && !daySchedule ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-[#2563EB]" />
            <p className="text-xs text-[#64748B] font-semibold">Loading daily timetable...</p>
          </div>
        ) : (
          <CardContent className="divide-y divide-[#E2E8F0] p-0">
            {timeSlots.map((slot) => {
              const entry = daySchedule[slot];

              return (
                <div key={slot} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors">
                  <div className="flex items-center gap-3 min-w-[200px]">
                    <div className="p-2 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                      <Clock size={18} />
                    </div>
                    <div>
                      <span className="font-extrabold text-xs text-[#0F172A]">{slot}</span>
                      <span className="text-[10px] text-[#64748B] block">Standard Lecture Window</span>
                    </div>
                  </div>

                  {entry ? (
                    <div className="flex-1 bg-white p-3.5 rounded-xl border border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="default">{entry.batch}</Badge>
                          <Badge
                            variant={
                              entry.status === "Ongoing"
                                ? "ai"
                                : entry.status === "Completed"
                                ? "success"
                                : "outline"
                            }
                          >
                            {entry.status}
                          </Badge>
                        </div>
                        <h4 className="font-extrabold text-sm text-[#0F172A] mt-1">{entry.subject}</h4>
                        <p className="text-xs text-[#64748B] flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1">
                            <GraduationCap size={14} className="text-[#2563EB]" /> {entry.faculty}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1 font-semibold text-[#7C3AED]">
                            <MapPin size={14} /> {entry.room}
                          </span>
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenModalForSlot(slot)}
                        className="text-xs font-bold text-[#2563EB]"
                      >
                        Edit Slot
                      </Button>
                    </div>
                  ) : (
                    <div className="flex-1 bg-[#F8FAFC] p-3 rounded-xl border border-dashed border-[#E2E8F0] flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#64748B]">Free Interval / Unassigned Slot</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenModalForSlot(slot)}
                        className="text-xs gap-1"
                      >
                        <Plus size={12} />
                        <span>Assign Class</span>
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        )}
      </Card>

      <TimetableModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultDay={selectedDay}
        defaultTimeSlot={selectedSlotForModal}
        onSlotSaved={() => fetchTimetable()}
      />
    </div>
  );
}

