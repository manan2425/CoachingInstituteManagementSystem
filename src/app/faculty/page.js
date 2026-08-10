"use client";

import { 
  Phone, 
  Mail, 
  Plus, 
  Star 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const facultyList = [
  {
    id: 1,
    name: "Prof. H.C. Verma",
    title: "Senior Physics Faculty",
    subject: "Physics (JEE / NEET)",
    experience: "18+ Years Experience",
    phone: "+91 98111 00112",
    email: "hcverma@eduleap.com",
    batches: ["JEE Mastermind 2026", "Class 12 Boards Rankers"],
    rating: "4.95",
    hours: "24 hrs / week",
    color: "#2563EB",
  },
  {
    id: 2,
    name: "Dr. Ananya Sen",
    title: "Head of Biology Department",
    subject: "Botany & Zoology",
    experience: "14+ Years Experience",
    phone: "+91 98222 00223",
    email: "ananya.sen@eduleap.com",
    batches: ["NEET Super 30"],
    rating: "4.92",
    hours: "20 hrs / week",
    color: "#7C3AED",
  },
  {
    id: 3,
    name: "Er. Amit Kumar",
    title: "Senior Mathematics Mentor",
    subject: "Mathematics & Calculus",
    experience: "12+ Years Experience",
    phone: "+91 98333 00334",
    email: "amit.kumar@eduleap.com",
    batches: ["JEE Mastermind 2026", "Class 10 Foundation"],
    rating: "4.88",
    hours: "26 hrs / week",
    color: "#4F46E5",
  },
  {
    id: 4,
    name: "Dr. Rastogi",
    title: "Organic Chemistry Specialist",
    subject: "Chemistry (Physical & Organic)",
    experience: "15+ Years Experience",
    phone: "+91 98444 00445",
    email: "dr.rastogi@eduleap.com",
    batches: ["JEE Mastermind 2026", "NEET Super 30"],
    rating: "4.90",
    hours: "22 hrs / week",
    color: "#10B981",
  },
];

export default function FacultyPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Faculty & Educator Directory</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Manage coaching staff, subject allocations, and weekly teaching schedules
          </p>
        </div>

        <Button className="gap-2">
          <Plus size={16} />
          <span>Add New Educator</span>
        </Button>
      </div>

      {/* Faculty Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {facultyList.map((f) => (
          <Card key={f.id} className="space-y-4">
            <CardHeader className="flex flex-row items-start gap-4 pb-2 border-b-0">
              <Avatar className="h-14 w-14 rounded-2xl">
                <AvatarFallback
                  className="rounded-2xl text-white font-extrabold text-lg"
                  style={{ backgroundColor: f.color }}
                >
                  {f.name.split(" ").map(n => n[0]).join("").slice(0,2)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base truncate">{f.name}</CardTitle>
                  <Badge variant="warning" className="gap-1">
                    <Star size={11} fill="#F59E0B" />
                    <span>{f.rating}</span>
                  </Badge>
                </div>
                <p className="text-xs font-semibold text-[#2563EB]">{f.title}</p>
                <CardDescription className="text-[11px] mt-0.5">{f.experience}</CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pt-0">
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#64748B]">Specialization:</span>
                  <span className="font-bold text-[#0F172A]">{f.subject}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#64748B]">Workload:</span>
                  <span className="font-bold text-[#4F46E5]">{f.hours}</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block mb-1.5">
                  Assigned Batches
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {f.batches.map((b) => (
                    <Badge key={b} variant="default">
                      {b}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <span className="flex items-center gap-1">
                  <Phone size={12} /> {f.phone}
                </span>
                <span className="flex items-center gap-1">
                  <Mail size={12} /> {f.email}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
