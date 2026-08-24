"use client";

import { useState, useEffect, useCallback } from "react";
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
  Upload,
  ExternalLink,
  Loader2 
} from "lucide-react";
import AssignmentModal from "@/components/modals/AssignmentModal";
import SubmissionsModal from "@/components/modals/SubmissionsModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAssignmentForSubmissions, setSelectedAssignmentForSubmissions] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchAssignments = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/assignments");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (json.data.assignments) setAssignments(json.data.assignments);
          if (json.data.submissions) setSubmissions(json.data.submissions);
        }
      }
    } catch (err) {
      console.error("Failed to load assignments:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  const handleAddAssignment = async (newAss) => {
    setAssignments((prev) => [newAss, ...prev]);
    try {
      await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAss),
      });
      fetchAssignments();
    } catch (err) {
      console.error("Add assignment error:", err);
    }
  };

  const handleGradeSubmission = async (subId, customGrade, customFeedback) => {
    const targetGrade = customGrade || "48 / 50 (A+)";
    const targetFeedback = customFeedback || "Excellent solution and clean methodology!";
    
    setSubmissions((prev) =>
      prev.map((s) => (s.id === subId ? { ...s, status: "Graded", grade: targetGrade, feedback: targetFeedback } : s))
    );

    try {
      await fetch("/api/assignments/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionId: subId,
          grade: targetGrade,
          feedback: targetFeedback,
        }),
      });
    } catch (err) {
      console.error("Grade submission error:", err);
    }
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
            <h3 className="text-2xl font-extrabold text-[#0F172A] mt-2">{assignments.filter(a => a.status === 'Active').length} Worksheets</h3>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Currently open for student submissions</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#F59E0B]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Pending Submissions to Grade</span>
            <h3 className="text-2xl font-extrabold text-[#F59E0B] mt-2">{submissions.filter(s => s.status !== 'Graded').length} Files</h3>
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

        {loading && assignments.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-[#2563EB]" />
            <p className="text-xs text-[#64748B] font-semibold">Loading assignments...</p>
          </div>
        ) : (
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

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedAssignmentForSubmissions(a)}
                    className="gap-1 text-xs"
                  >
                    <span>View Submissions</span>
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        )}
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
              <TableHead>Uploaded File (PDF)</TableHead>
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
                  <a
                    href={`/api/assignments/file?filename=${encodeURIComponent(sub.filename)}&title=${encodeURIComponent(sub.assignmentTitle)}&student=${encodeURIComponent(sub.studentName)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#2563EB] font-bold underline flex items-center gap-1 hover:text-[#1D4ED8] transition-colors"
                    title="Open submitted PDF file in new browser tab"
                  >
                    <FileText size={12} />
                    <span>{sub.filename}</span>
                    <ExternalLink size={10} className="ml-0.5" />
                  </a>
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

      <SubmissionsModal
        isOpen={!!selectedAssignmentForSubmissions}
        onClose={() => setSelectedAssignmentForSubmissions(null)}
        assignment={selectedAssignmentForSubmissions}
        submissions={submissions}
        onGrade={handleGradeSubmission}
      />
    </div>
  );
}

