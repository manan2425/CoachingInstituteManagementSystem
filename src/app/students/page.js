"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  Search, 
  Filter, 
  Plus, 
  Phone, 
  MoreVertical, 
  CheckCircle2, 
  AlertCircle,
  Download,
  Loader2
} from "lucide-react";
import AdmissionModal from "@/components/modals/AdmissionModal";
import StudentProfileModal from "@/components/modals/StudentProfileModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { exportToCsv } from "@/lib/export-utils";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (selectedBatch && selectedBatch !== "All") params.append("batch", selectedBatch);

      const res = await fetch(`/api/students?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStudents(json.data);
        }
      }
    } catch (err) {
      console.error("Failed to load students:", err);
    } finally {
      setLoading(false);
    }
  }, [search, selectedBatch]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchStudents();
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [fetchStudents]);

  const handleAddStudent = async (newStudent) => {
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent),
      });
      if (res.ok) {
        fetchStudents();
      }
    } catch (err) {
      console.error("Add student error:", err);
    }
  };

  const handleExportCSV = () => {
    exportToCsv(
      "EduLeap_Students_Directory",
      [
        { label: "Roll No", key: "rollNo" },
        { label: "Student Name", key: "name" },
        { label: "Phone", key: "phone" },
        { label: "Course / Stream", key: "course" },
        { label: "Batch", key: "batch" },
        { label: "Parent Name", key: "parentName" },
        { label: "Parent Phone", key: "parentPhone" },
        { label: "Fee Status", key: "feeStatus" },
      ],
      students
    );
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Student Management Directory</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Manage student admissions, batch allocations, and profile cards ({students.length} Students)
          </p>
        </div>

        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          <Plus size={16} />
          <span>New Student Admission</span>
        </Button>
      </div>

      {/* Filter & Search Bar */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <Input
              type="text"
              placeholder="Search by student name, roll number, or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#F8FAFC]"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A]">
              <Filter size={14} className="text-[#2563EB]" />
              <span>Batch:</span>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="bg-transparent focus:outline-none text-xs font-bold text-[#2563EB]"
              >
                <option value="All">All Batches</option>
                <option value="JEE">JEE Mastermind</option>
                <option value="NEET">NEET Super 30</option>
                <option value="Foundation">Class 10 Foundation</option>
                <option value="Boards">Class 12 Boards</option>
              </select>
            </div>

            <Button variant="outline" size="sm" onClick={handleExportCSV} className="gap-1.5">
              <Download size={14} />
              <span>Export CSV</span>
            </Button>

          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card className="overflow-hidden">
        {loading && students.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-[#2563EB]" />
            <p className="text-xs text-[#64748B] font-semibold">Loading student records from PostgreSQL database...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll No</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Stream & Assigned Batch</TableHead>
                <TableHead>Parent Details</TableHead>
                <TableHead>Fee Status</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((s) => (
                <TableRow
                  key={s.id}
                  onClick={() => setSelectedStudent(s)}
                  className="cursor-pointer hover:bg-[#F8FAFC] transition-colors"
                >
                  <TableCell>
                    <Badge variant="default">{s.rollNo}</Badge>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-[#4F46E5]/10 text-[#4F46E5]">
                          {s.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-[#0F172A]">{s.name}</p>
                        <p className="text-[11px] text-[#64748B] flex items-center gap-1 mt-0.5">
                          <Phone size={10} /> {s.phone}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <p className="font-bold text-[#0F172A]">{s.course}</p>
                    <p className="text-[11px] text-[#64748B]">{s.batch}</p>
                  </TableCell>

                  <TableCell>
                    <p className="font-semibold text-[#0F172A]">{s.parentName}</p>
                    <p className="text-[11px] text-[#64748B]">{s.parentPhone}</p>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        s.feeStatus === "Paid"
                          ? "success"
                          : s.feeStatus === "Partial"
                          ? "warning"
                          : "destructive"
                      }
                      className="gap-1"
                    >
                      {s.feeStatus === "Paid" && <CheckCircle2 size={11} />}
                      {s.feeStatus === "Overdue" && <AlertCircle size={11} />}
                      <span>{s.feeStatus}</span>
                    </Badge>
                  </TableCell>

                  <TableCell className="text-center" onClick={(e) => e.stopPropagation()}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedStudent(s)}
                      className="text-xs font-bold text-[#2563EB]"
                    >
                      View Profile
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <AdmissionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddStudent={handleAddStudent}
      />

      <StudentProfileModal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        student={selectedStudent}
      />
    </div>
  );
}
