"use client";

import { useState } from "react";
import { 
  BookOpen, 
  Plus, 
  CheckCircle2, 
  Clock, 
  FolderKanban, 
  Layers, 
  GraduationCap, 
  Sparkles, 
  ChevronDown, 
  ChevronRight 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";

const initialCourses = [
  {
    id: 1,
    title: "BscIT Information Technology Course",
    batch: "BscIT Batch 2024",
    leadInstructor: "Prof. S. R. Patil",
    overallProgress: 72,
    completedLessons: 36,
    totalLessons: 50,
    totalHours: 120,
    modules: [
      { id: 101, title: "Module 1: Basic Databases & SQL Fundamentals", lessonsCount: 15, duration: "30 Hours", status: "Completed" },
      { id: 102, title: "Module 2: Client Side Scripting & Web Frameworks", lessonsCount: 15, duration: "40 Hours", status: "In Progress" },
      { id: 103, title: "Module 3: Advanced Computing & Distributed Architecture", lessonsCount: 20, duration: "50 Hours", status: "Upcoming" },
    ]
  },
  {
    id: 2,
    title: "IIT-JEE Advanced Mastermind Program",
    batch: "JEE Mastermind 2026",
    leadInstructor: "Prof. H.C. Verma & Er. Amit Kumar",
    overallProgress: 78,
    completedLessons: 62,
    totalLessons: 80,
    totalHours: 240,
    modules: [
      { id: 201, title: "Module 1: Mechanics, Rotational Motion & Energy", lessonsCount: 25, duration: "75 Hours", status: "Completed" },
      { id: 202, title: "Module 2: Electromagnetism, Optics & Modern Physics", lessonsCount: 30, duration: "90 Hours", status: "In Progress" },
      { id: 203, title: "Module 3: Organic Reaction Mechanisms & Calculus", lessonsCount: 25, duration: "75 Hours", status: "Upcoming" },
    ]
  },
  {
    id: 3,
    title: "NEET Medical Achievers Biology & Chemistry",
    batch: "NEET Super 30",
    leadInstructor: "Dr. Ananya Sen & Dr. Rastogi",
    overallProgress: 85,
    completedLessons: 68,
    totalLessons: 80,
    totalHours: 220,
    modules: [
      { id: 301, title: "Module 1: Cell Biology, Genetics & Evolution", lessonsCount: 30, duration: "80 Hours", status: "Completed" },
      { id: 302, title: "Module 2: Human Physiology & Plant Anatomy", lessonsCount: 30, duration: "80 Hours", status: "In Progress" },
      { id: 303, title: "Module 3: Biomolecules & Organic Synthesis", lessonsCount: 20, duration: "60 Hours", status: "Upcoming" },
    ]
  }
];

export default function CoursesPage() {
  const [courses, setCourses] = useState(initialCourses);
  const [newModuleName, setNewModuleName] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState(1);

  const handleAddModule = (courseId) => {
    if (!newModuleName) return;

    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === courseId) {
          return {
            ...c,
            modules: [
              ...c.modules,
              {
                id: Date.now(),
                title: `Module ${c.modules.length + 1}: ${newModuleName}`,
                lessonsCount: 15,
                duration: "30 Hours",
                status: "Upcoming",
              },
            ],
          };
        }
        return c;
      })
    );
    setNewModuleName("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Course & Syllabus Module Manager</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Configure coaching course structures, syllabus modules, lesson counts, and assigned faculty
          </p>
        </div>

        <Button className="gap-2">
          <Plus size={16} />
          <span>Create New Course</span>
        </Button>
      </div>

      {/* Course List & Syllabus Expansion Grid */}
      <div className="space-y-6">
        {courses.map((c) => (
          <Card key={c.id} className="overflow-hidden">
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="default">{c.batch}</Badge>
                  <span className="text-xs text-[#64748B] font-medium">• {c.totalHours} Total Hours</span>
                </div>
                <CardTitle className="text-lg mt-1">{c.title}</CardTitle>
                <CardDescription className="text-xs mt-0.5 flex items-center gap-1.5 text-[#0F172A]">
                  <GraduationCap size={14} className="text-[#2563EB]" />
                  <span>Lead Instructor: <strong>{c.leadInstructor}</strong></span>
                </CardDescription>
              </div>

              {/* Progress Summary Gauge */}
              <div className="w-full md:w-64 space-y-1.5 bg-white p-3 rounded-xl border border-[#E2E8F0]">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#64748B]">Syllabus Completed</span>
                  <span className="text-[#2563EB]">{c.overallProgress}% ({c.completedLessons}/{c.totalLessons} Lessons)</span>
                </div>
                <Progress value={c.overallProgress} colorClass="bg-[#2563EB]" />
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                  <Layers size={14} className="text-[#7C3AED]" />
                  Syllabus Breakdown Modules ({c.modules.length} Modules)
                </h4>
              </div>

              <div className="space-y-3">
                {c.modules.map((m) => (
                  <div
                    key={m.id}
                    className="p-3.5 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-[#2563EB]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          m.status === "Completed"
                            ? "success"
                            : m.status === "In Progress"
                            ? "ai"
                            : "outline"
                        }
                      >
                        {m.status}
                      </Badge>
                      <div>
                        <h5 className="font-bold text-xs text-[#0F172A]">{m.title}</h5>
                        <p className="text-[11px] text-[#64748B] mt-0.5">
                          {m.lessonsCount} Structured Lessons • Duration: {m.duration}
                        </p>
                      </div>
                    </div>

                    <Button variant="outline" size="sm" className="text-xs gap-1">
                      <span>Edit Module</span>
                    </Button>
                  </div>
                ))}
              </div>

              {/* Add Module Bar */}
              <div className="pt-2 flex items-center gap-3">
                <Input
                  type="text"
                  placeholder="Enter new syllabus module title..."
                  value={selectedCourseId === c.id ? newModuleName : ""}
                  onChange={(e) => {
                    setSelectedCourseId(c.id);
                    setNewModuleName(e.target.value);
                  }}
                  className="bg-[#F8FAFC] font-semibold text-xs"
                />
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => handleAddModule(c.id)}
                  className="shrink-0 gap-1.5"
                >
                  <Plus size={14} />
                  <span>Add Module</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
