"use client";

import { useState } from "react";
import { 
  BookOpen, 
  Clock, 
  MapPin, 
  GraduationCap, 
  Plus
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const batchesList = [
  {
    id: 1,
    title: "JEE Mastermind 2026",
    stream: "IIT-JEE Advanced",
    faculty: "Prof. H.C. Verma & Dr. Rastogi",
    enrolled: 44,
    capacity: 50,
    time: "07:30 AM - 10:30 AM (Mon-Fri)",
    room: "Hall A (Smart Room 101)",
    status: "Active",
    badgeVariant: "default",
    colorClass: "bg-[#2563EB]",
  },
  {
    id: 2,
    title: "NEET Super 30",
    stream: "NEET Medical Achievers",
    faculty: "Dr. Ananya Sen & Dr. Mehta",
    enrolled: 29,
    capacity: 30,
    time: "11:00 AM - 02:00 PM (Mon-Sat)",
    room: "Biology Lab 202",
    status: "Near Capacity",
    badgeVariant: "ai",
    colorClass: "bg-[#7C3AED]",
  },
  {
    id: 3,
    title: "Class 10 Foundation (CBSE/ICSE)",
    stream: "Pre-Nurture Board 10",
    faculty: "Er. Amit Kumar & Ms. Simran",
    enrolled: 38,
    capacity: 45,
    time: "04:00 PM - 07:00 PM (Tue-Sun)",
    room: "Hall C (Room 104)",
    status: "Active",
    badgeVariant: "secondary",
    colorClass: "bg-[#4F46E5]",
  },
  {
    id: 4,
    title: "Class 12 Boards Rankers",
    stream: "Physics & Chemistry Crash",
    faculty: "Prof. S.K. Goyal",
    enrolled: 50,
    capacity: 50,
    time: "05:30 PM - 08:30 PM (Daily)",
    room: "Auditorium Main",
    status: "FULL",
    badgeVariant: "destructive",
    colorClass: "bg-[#EF4444]",
  },
];

export default function BatchesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Batches & Course Management</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Overview of active coaching batches, assigned faculty, and classroom timetables
          </p>
        </div>

        <Button className="gap-2">
          <Plus size={16} />
          <span>Create New Batch</span>
        </Button>
      </div>

      {/* Batches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {batchesList.map((b) => {
          const filledPercentage = Math.round((b.enrolled / b.capacity) * 100);

          return (
            <Card key={b.id} className="space-y-4">
              <CardHeader className="flex flex-row items-start justify-between pb-2 border-b-0">
                <div>
                  <Badge variant={b.badgeVariant} className="uppercase tracking-wider">
                    {b.stream}
                  </Badge>
                  <CardTitle className="text-lg mt-2">{b.title}</CardTitle>
                </div>
                <Badge
                  variant={
                    b.status === "FULL"
                      ? "destructive"
                      : b.status === "Near Capacity"
                      ? "warning"
                      : "success"
                  }
                >
                  {b.status}
                </Badge>
              </CardHeader>

              <CardContent className="space-y-3 pt-0">
                <div className="space-y-2 text-xs text-[#64748B]">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={16} className="text-[#2563EB]" />
                    <span>Assigned Faculty: <strong className="text-[#0F172A]">{b.faculty}</strong></span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-[#4F46E5]" />
                    <span>Schedule: <strong className="text-[#0F172A]">{b.time}</strong></span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#7C3AED]" />
                    <span>Venue: <strong className="text-[#0F172A]">{b.room}</strong></span>
                  </div>
                </div>

                {/* Enrollment Progress Gauge */}
                <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#64748B]">Enrollment Capacity</span>
                    <span className="text-[#0F172A]">
                      {b.enrolled} / {b.capacity} Seats ({filledPercentage}%)
                    </span>
                  </div>

                  <Progress value={filledPercentage} colorClass={b.colorClass} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
