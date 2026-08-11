"use client";

import { useState } from "react";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  GraduationCap, 
  Plus, 
  CheckCircle2, 
  Sparkles, 
  Users 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const timeSlots = ["09:00 AM - 10:30 AM", "11:00 AM - 12:30 PM", "02:00 PM - 03:30 PM", "04:30 PM - 06:00 PM"];

const initialTimetableData = {
  Monday: {
    "09:00 AM - 10:30 AM": { subject: "Discrete Mathematics", faculty: "Dr. Amit Sharma", room: "Room 204", batch: "BscIT Batch 2024", status: "Completed" },
    "11:00 AM - 12:30 PM": { subject: "IIT-JEE Mechanics & Physics", faculty: "Prof. H.C. Verma", room: "Smart Room 101", batch: "JEE Mastermind 2026", status: "Ongoing" },
    "02:00 PM - 03:30 PM": { subject: "NEET Organic Chemistry", faculty: "Dr. Rastogi", room: "Biology Lab 202", batch: "NEET Super 30", status: "Upcoming" },
    "04:30 PM - 06:00 PM": { subject: "Class 10 Foundation Algebra", faculty: "Er. Amit Kumar", room: "Hall C (Room 104)", batch: "Class 10 Foundation", status: "Upcoming" },
  },
  Tuesday: {
    "09:00 AM - 10:30 AM": { subject: "Web Programming & Client Scripting", faculty: "Prof. S. R. Patil", room: "Computer Lab 1", batch: "BscIT Batch 2024", status: "Completed" },
    "11:00 AM - 12:30 PM": { subject: "IIT-JEE Calculus & Algebra", faculty: "Er. Amit Kumar", room: "Smart Room 101", batch: "JEE Mastermind 2026", status: "Upcoming" },
    "02:00 PM - 03:30 PM": { subject: "NEET Plant Physiology & Botany", faculty: "Dr. Ananya Sen", room: "Biology Lab 202", batch: "NEET Super 30", status: "Upcoming" },
  },
  Wednesday: {
    "09:00 AM - 10:30 AM": { subject: "DBMS & SQL Query Optimization", faculty: "Prof. S. R. Patil", room: "Computer Lab 2", batch: "BscIT Batch 2024", status: "Upcoming" },
    "11:00 AM - 12:30 PM": { subject: "Physics Electromagnetism", faculty: "Prof. H.C. Verma", room: "Smart Room 101", batch: "JEE Mastermind 2026", status: "Upcoming" },
  },
  Thursday: {
    "09:00 AM - 10:30 AM": { subject: "NEET Zoology & Human Anatomy", faculty: "Dr. Ananya Sen", room: "Biology Lab 202", batch: "NEET Super 30", status: "Upcoming" },
    "11:00 AM - 12:30 PM": { subject: "Class 12 Boards Physics Crash", faculty: "Prof. S.K. Goyal", room: "Auditorium Main", batch: "Class 12 Boards", status: "Upcoming" },
  },
  Friday: {
    "09:00 AM - 10:30 AM": { subject: "Discrete Mathematics Tutorial", faculty: "Dr. Amit Sharma", room: "Room 204", batch: "BscIT Batch 2024", status: "Upcoming" },
    "11:00 AM - 12:30 PM": { subject: "JEE Grand Mock Test Discussion", faculty: "Prof. H.C. Verma", room: "Auditorium Main", batch: "JEE Mastermind 2026", status: "Upcoming" },
  },
  Saturday: {
    "09:00 AM - 10:30 AM": { subject: "Special Doubt Solving Session", faculty: "Er. Amit Kumar", room: "Hall C (Room 104)", batch: "All Batches", status: "Upcoming" },
  }
};

export default function TimetablePage() {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [timetable] = useState(initialTimetableData);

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

        <Button className="gap-2">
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

                    <Button variant="ghost" size="sm" className="text-xs font-bold text-[#2563EB]">
                      Edit Slot
                    </Button>
                  </div>
                ) : (
                  <div className="flex-1 bg-[#F8FAFC] p-3 rounded-xl border border-dashed border-[#E2E8F0] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#64748B]">Free Interval / Unassigned Slot</span>
                    <Button variant="outline" size="sm" className="text-xs gap-1">
                      <Plus size={12} />
                      <span>Assign Class</span>
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
