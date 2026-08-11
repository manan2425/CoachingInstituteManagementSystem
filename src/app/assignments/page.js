"use client";

import { useState } from "react";
import { 
  FileCheck, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  FileText, 
  GraduationCap, 
  Sparkles, 
  Upload 
} from "lucide-react";
import AssignmentModal from "@/components/modals/AssignmentModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const initialAssignments = [
  { id: 1, title: "SQL Join Queries Sheet 02", subject: "DBMS & Database Systems", batch: "BscIT Batch 2024", instructor: "Prof. S. R. Patil", dueDate: "12 Aug 2026", maxMarks: 50, submissionsCount: 36, totalStudents: 50, status: "Active" },
  { id: 2, title: "Rotational Motion Advanced Worksheet #3", subject: "Physics (IIT-JEE)", batch: "JEE Mastermind 2026", instructor: "Prof. H.C. Verma", dueDate: "15 Aug 2026", maxMarks: 100, submissionsCount: 40, totalStudents: 44, status: "Active" },
  { id: 3, title: "Organic Chemistry Nomenclature Practice", subject: "Chemistry (NEET)", batch: "NEET Super 30", instructor: "Dr. Rastogi", dueDate: "10 Aug 2026", maxMarks: 50, submissionsCount: 29, totalStudents: 30, status: "Completed" },
  { id: 4, title: "Class 10 Trigonometry Practice Sheet", subject: "Mathematics", batch: "Class 10 Foundation", instructor: "Er. Amit Kumar", dueDate: "05 Aug 2026", maxMarks: 30, submissionsCount: 38, totalStudents: 38, status: "Completed" },
];

const initialSubmissions = [
  { id: 101, studentName: "Aarav Sharma", rollNo: "EL-4082", assignmentTitle: "SQL Join Queries Sheet 02", filename: "SQL_Assignment_Aarav.pdf", submissionDate: "10 Aug 2026", status: "Submitted", grade: "-", feedback: "-" },
  { id: 102, studentName: "Ananya Roy", rollNo: "EL-4083", assignmentTitle: "Organic Chemistry Nomenclature", filename: "Chem_Nomenclature_Ananya.pdf", submissionDate: "09 Aug 2026", status: "Graded", grade: "48 / 50 (A+)", feedback: "Excellent work on IUPAC naming rules!" },
  { id: 103, studentName: "Rohan Verma", rollNo: "EL-4080", assignmentTitle: "SQL Join Queries Sheet 02", filename: "DBMS_Rohan_v2.docx", submissionDate: "11 Aug 2026", status: "Submitted", grade: "-", feedback: "-" },
  { id: 104, studentName: "Kshitij Gupta", rollNo: "EL-5520", assignmentTitle: "Rotational Motion Worksheet #3", filename: "Physics_Worksheet_Kshitij.pdf", submissionDate: "10 Aug 2026", status: "Graded", grade: "92 / 100", feedback: "Great step-by-step torque equations." },
];

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedTab, setSelectedTab] = useState("all");

  const handleAddAssignment = (newAss) => {
    setAssignments((prev) => [newAss, ...prev]);
  };

  const handleGradeSubmission = (subId) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === subId ? { ...s, status: "Graded", grade: "46 / 50", feedback: "Well structured solution!" } : s))
    );
  };

  const filteredAssignments = assignments.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.subject.toLowerCase().includes(search.toLowerCase()) ||
      a.batch.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Assignment & Homework Grading Desk</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Dispatch practice worksheets to student batches, view submitted files, and assign teacher grades
          </p>
        </div>

        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          <Plus size={16} />
          <span>Create New Assignment</span>
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-[#2563EB]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Active Homework Sheets</span>
            <h3 className="text-2xl font-extrabold text-[#0F172A] mt-2">2 Worksheets</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Currently open for student submissions</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#F59E0B]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Pending Submissions to Grade</span>
            <h3 className="text-2xl font-extrabold text-[#F59E0B] mt-2">14 Files</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Requires faculty review & marks entry</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#10B981]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Submission Rate</span>
            <h3 className="text-2xl font-extrabold text-[#10B981] mt-2">88.2%</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">143 out of 162 total enrolled students</p>
          </CardContent>
        </Card>
      </div>

      {/* Dispatched Assignments List */}
      <Card>
        <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-row items-center justify-between">
          <div>
            <CardTitle>Dispatched Batch Assignments</CardTitle>
            <CardDescription>Practice sheets assigned to student portals</CardDescription>
          </div>
          <Badge variant="default">{assignments.length} Total Assignments</Badge>
        </CardHeader>

        <CardContent className="divide-y divide-[#E2E8F0] p-0">
          {filteredAssignments.map((a) => (
            <div key={a.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#2563EB]/10 text-[#2563EB] mt-0.5">
                  <FileCheck size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">{a.batch}</Badge>
                    <Badge variant={a.status === "Active" ? "ai" : "success"}>{a.status}</Badge>
                  </div>
                  <h4 className="font-extrabold text-sm text-[#0F172A] mt-1">{a.title}</h4>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Subject: <strong>{a.subject}</strong> • Instructor: {a.instructor}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right">
                  <span className="text-xs font-bold text-[#2563EB] block flex items-center gap-1">
                    <Calendar size={12} /> Due: {a.dueDate}
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    {a.submissionsCount} of {a.totalStudents} Submitted
                  </span>
                </div>

                <Button variant="outline" size="sm" className="gap-1 text-xs">
                  <span>View Submissions</span>
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Student Submissions & Grading Table */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <CardTitle>Student Submission Files & Grade Ledger</CardTitle>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Roll No</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Assignment Title</TableHead>
              <TableHead>Uploaded File</TableHead>
              <TableHead>Submission Date</TableHead>
              <TableHead>Status & Grade</TableHead>
              <TableHead className="text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map((sub) => (
              <TableRow key={sub.id}>
                <TableCell>
                  <Badge variant="default">{sub.rollNo}</Badge>
                </TableCell>

                <TableCell className="font-bold text-[#0F172A]">{sub.studentName}</TableCell>

                <TableCell className="text-xs font-semibold text-[#0F172A]">{sub.assignmentTitle}</TableCell>

                <TableCell>
                  <span className="text-xs text-[#2563EB] font-bold underline flex items-center gap-1 cursor-pointer">
                    <FileText size={12} /> {sub.filename}
                  </span>
                </TableCell>

                <TableCell className="text-xs text-[#64748B]">{sub.submissionDate}</TableCell>

                <TableCell>
                  {sub.status === "Graded" ? (
                    <div className="space-y-0.5">
                      <Badge variant="success">{sub.grade}</Badge>
                      <p className="text-[10px] text-[#64748B]">{sub.feedback}</p>
                    </div>
                  ) : (
                    <Badge variant="warning">Awaiting Grade</Badge>
                  )}
                </TableCell>

                <TableCell className="text-center">
                  {sub.status === "Graded" ? (
                    <Badge variant="outline" className="gap-1">
                      <CheckCircle2 size={11} className="text-[#10B981]" /> Graded
                    </Badge>
                  ) : (
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleGradeSubmission(sub.id)}
                      className="gap-1 text-xs"
                    >
                      <Sparkles size={12} />
                      <span>Enter Grade</span>
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <AssignmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddAssignment={handleAddAssignment}
      />
    </div>
  );
}
