"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  GraduationCap, 
  CheckCircle2, 
  Calendar, 
  Trophy, 
  BookOpen, 
  FileText, 
  Sparkles, 
  ArrowRight, 
  ExternalLink,
  Award,
  LogOut,
  ShieldAlert,
  Loader2
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function StudentDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStudentData() {
      try {
        const res = await fetch("/api/student/dashboard");
        if (res.ok) {
          const json = await res.json();
          if (json.success) setData(json.data);
        }
      } catch (err) {
        console.error("Failed to load student portal data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadStudentData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 space-y-3">
        <Loader2 size={36} className="animate-spin text-[#2563EB]" />
        <p className="text-xs font-extrabold text-[#64748B]">Loading Student Portal Experience...</p>
      </div>
    );
  }

  const student = data || {
    name: "Rahul Verma",
    rollNo: "EL-4080",
    course: "Class 10 Foundation & JEE Prep",
    batch: "Class 10 Foundation Batch A",
    attendanceRate: 94,
    presentDays: 44,
    totalDays: 47,
    rank: "#4 in Batch",
    percentile: "96.8%",
    pendingAssignments: [
      { id: "1", title: "SQL Join Queries Sheet 02", subject: "DBMS", dueDate: "28 Aug 2026", status: "Pending", filename: "SQL_Assignment_Aarav.pdf" },
      { id: "2", title: "Trigonometry Practice Sheet", subject: "Mathematics", dueDate: "30 Aug 2026", status: "Submitted", filename: "DBMS_Rohan_v2.docx" },
    ],
    upcomingExams: [
      { id: "101", title: "Class 10 Foundation Monthly Mock Test #3", date: "29 Aug 2026", duration: "3 Hours", maxMarks: 300 },
      { id: "102", title: "Science Weekly Chapter Quiz", date: "02 Sep 2026", duration: "1 Hour", maxMarks: 50 },
    ],
    recentScorecards: [
      { testName: "JEE Advanced Mock Test #4", totalScore: 248, maxMarks: 300, percentile: "98.2%", rank: 3, physics: 88, chem: 82, math: 78 },
      { testName: "Mathematics Mid-Term Assessment", totalScore: 92, maxMarks: 100, percentile: "96.5%", rank: 4, physics: 0, chem: 0, math: 92 },
    ],
    aiWeakTopics: ["Rotational Mechanics (Torque)", "Integration by Parts", "Organic Isomerism"],
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8 space-y-6">
      {/* Top Navbar Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#7C3AED] text-white shadow-md shadow-[#2563EB]/20">
            <GraduationCap size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="default">{student.rollNo}</Badge>
              <Badge variant="ai" className="uppercase text-[10px]">Student Portal</Badge>
            </div>
            <h1 className="text-xl font-extrabold text-[#0F172A] mt-0.5">Welcome Back, {student.name}! 👋</h1>
            <p className="text-xs text-[#64748B]">Enrolled Batch: <strong>{student.batch}</strong></p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <Button variant="outline" size="sm" onClick={() => router.push("/")} className="text-xs">
            Admin View
          </Button>
          <Button variant="destructive" size="sm" onClick={handleLogout} className="gap-1.5 text-xs">
            <LogOut size={14} />
            <span>Sign Out</span>
          </Button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-[#10B981]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Attendance Rate</span>
            <h3 className="text-2xl font-extrabold text-[#10B981] mt-1">{student.attendanceRate}%</h3>
            <p className="text-xs text-[#64748B] mt-0.5">{student.presentDays} of {student.totalDays} Lectures Attended</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#7C3AED]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Batch AIR Rank</span>
            <h3 className="text-2xl font-extrabold text-[#7C3AED] mt-1">{student.rank}</h3>
            <p className="text-xs text-[#64748B] mt-0.5">Overall Percentile: <strong>{student.percentile}</strong></p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#2563EB]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Target Stream</span>
            <h3 className="text-lg font-extrabold text-[#0F172A] mt-1 truncate">{student.course}</h3>
            <p className="text-xs text-[#2563EB] mt-0.5 font-bold">2026 Board / Competitive Exam</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#F59E0B]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Homework Pending</span>
            <h3 className="text-2xl font-extrabold text-[#F59E0B] mt-1">1 Worksheet</h3>
            <p className="text-xs text-[#64748B] mt-0.5">Due in 4 Days</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Homework & Scorecards (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Homework Sheets */}
          <Card>
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-row items-center justify-between">
              <div>
                <CardTitle>Assigned Homework & Worksheets</CardTitle>
                <CardDescription>Upload solution files & view faculty grades</CardDescription>
              </div>
              <Badge variant="default">{student.pendingAssignments.length} Assignments</Badge>
            </CardHeader>
            <CardContent className="divide-y divide-[#E2E8F0] p-0">
              {student.pendingAssignments.map((ass) => (
                <div key={ass.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-[#2563EB]/10 text-[#2563EB] mt-0.5">
                      <BookOpen size={18} />
                    </div>
                    <div>
                      <Badge variant="default">{ass.subject}</Badge>
                      <h4 className="font-bold text-sm text-[#0F172A] mt-1">{ass.title}</h4>
                      <p className="text-xs text-[#64748B] mt-0.5">Due Date: <strong className="text-[#2563EB]">{ass.dueDate}</strong></p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={`/api/assignments/file?filename=${encodeURIComponent(ass.filename || "Worksheet.pdf")}&title=${encodeURIComponent(ass.title)}&student=${encodeURIComponent(student.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB]/20 rounded-xl text-xs font-bold transition-colors"
                    >
                      <FileText size={12} />
                      <span>Download PDF</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Test Performance Scorecards */}
          <Card className="overflow-hidden">
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Mock Test Scorecards</CardTitle>
                <CardDescription>Subject-wise marks, percentiles, and batch rank</CardDescription>
              </div>
              <Trophy size={20} className="text-[#7C3AED]" />
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Test Name</TableHead>
                  <TableHead>Physics</TableHead>
                  <TableHead>Chemistry</TableHead>
                  <TableHead>Maths</TableHead>
                  <TableHead>Total Score</TableHead>
                  <TableHead>Percentile & Rank</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {student.recentScorecards.map((sc, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-bold text-xs text-[#0F172A]">{sc.testName}</TableCell>
                    <TableCell className="text-xs font-semibold">{sc.physics || "-"}</TableCell>
                    <TableCell className="text-xs font-semibold">{sc.chem || "-"}</TableCell>
                    <TableCell className="text-xs font-semibold">{sc.math || "-"}</TableCell>
                    <TableCell>
                      <span className="text-xs font-extrabold text-[#2563EB]">{sc.totalScore} / {sc.maxMarks}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Badge variant="ai">{sc.percentile}</Badge>
                        <Badge variant="success">Rank #{sc.rank}</Badge>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        {/* Right Column: AI Assistant & Upcoming Tests (1 col) */}
        <div className="space-y-6">
          {/* AI Weak Topic Diagnostic Card */}
          <Card variant="ai" className="bg-gradient-to-br from-white via-[#FAF5FF] to-[#F3E8FF] border-[#E9D5FF]">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-[#7C3AED]" />
                <CardTitle className="text-sm">AI Weak Topic Diagnostics</CardTitle>
              </div>
              <CardDescription className="text-xs">Identified topics requiring revision before next mock test</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {student.aiWeakTopics.map((topic, i) => (
                <div key={i} className="p-2.5 bg-white rounded-xl border border-[#E9D5FF] flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0F172A] flex items-center gap-1.5">
                    <ShieldAlert size={14} className="text-amber-500 shrink-0" />
                    {topic}
                  </span>
                  <Badge variant="warning" className="text-[10px]">Needs Practice</Badge>
                </div>
              ))}

              <Button
                onClick={() => router.push("/ai-assistant")}
                variant="ai"
                className="w-full gap-2 text-xs font-bold mt-2"
              >
                <Sparkles size={14} />
                <span>Launch AI Doubt Solver</span>
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Tests Schedule */}
          <Card>
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <CardTitle className="text-sm">Upcoming Test Series</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-[#E2E8F0] p-0">
              {student.upcomingExams.map((exam) => (
                <div key={exam.id} className="p-3.5 space-y-1 hover:bg-[#F8FAFC] transition-colors">
                  <span className="text-[10px] font-bold text-[#2563EB] block flex items-center gap-1">
                    <Calendar size={12} /> Scheduled: {exam.date} ({exam.duration})
                  </span>
                  <h5 className="font-bold text-xs text-[#0F172A]">{exam.title}</h5>
                  <p className="text-[11px] text-[#64748B]">Max Marks: {exam.maxMarks} • Syllabus: Full Course</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
