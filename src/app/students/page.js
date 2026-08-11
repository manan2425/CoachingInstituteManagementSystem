"use client";

import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus, 
  Phone, 
  MoreVertical, 
  CheckCircle2, 
  AlertCircle,
  Download
} from "lucide-react";
import AdmissionModal from "@/components/modals/AdmissionModal";
import StudentProfileModal from "@/components/modals/StudentProfileModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const initialStudents = [
  { id: 1, name: "Aarav Sharma", rollNo: "EL-4082", gender: "Male", phone: "+91 98765 43210", email: "aarav.s@gmail.com", course: "IIT-JEE Advanced", batch: "JEE Mastermind 2026", parentName: "Ramesh Sharma", parentPhone: "+91 98111 22334", feeStatus: "Paid", admissionDate: "12 May 2026" },
  { id: 2, name: "Ananya Roy", rollNo: "EL-4083", gender: "Female", phone: "+91 98765 12345", email: "ananya.r@gmail.com", course: "NEET Medical Achievers", batch: "NEET Super 30", parentName: "Sunil Roy", parentPhone: "+91 98222 33445", feeStatus: "Partial", admissionDate: "14 Jun 2026" },
  { id: 3, name: "Rohan Verma", rollNo: "EL-4080", gender: "Male", phone: "+91 98765 99887", email: "rohan.v@gmail.com", course: "Class 10 Foundation", batch: "Foundation Class 10 Batch B", parentName: "Vijay Verma", parentPhone: "+91 98333 44556", feeStatus: "Paid", admissionDate: "01 Jul 2026" },
  { id: 4, name: "Priya Nair", rollNo: "EL-4078", gender: "Female", phone: "+91 98765 55443", email: "priya.n@gmail.com", course: "Class 12 Physics", batch: "Class 12 Boards Rankers", parentName: "Deepak Nair", parentPhone: "+91 98444 55667", feeStatus: "Overdue", admissionDate: "20 Jul 2026" },
  { id: 5, name: "Kshitij Gupta", rollNo: "EL-5520", gender: "Male", phone: "+91 98765 66778", email: "kshitij@gmail.com", course: "IIT-JEE Advanced", batch: "JEE Mastermind 2026", parentName: "Alok Gupta", parentPhone: "+91 98555 66778", feeStatus: "Paid", admissionDate: "02 Aug 2026" },
  { id: 6, name: "Isha Malhotra", rollNo: "EL-3990", gender: "Female", phone: "+91 98765 77889", email: "isha.m@gmail.com", course: "NEET Medical Achievers", batch: "NEET Super 30", parentName: "Vikram Malhotra", parentPhone: "+91 98666 77889", feeStatus: "Overdue", admissionDate: "05 Aug 2026" },
];

export default function StudentsPage() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleAddStudent = (newStudent) => {
    setStudents((prev) => [
      { id: Date.now(), ...newStudent },
      ...prev,
    ]);
  };

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      s.phone.includes(search);
    const matchesBatch = selectedBatch === "All" || s.batch.includes(selectedBatch);
    return matchesSearch && matchesBatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Student Management Directory</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Manage student admissions, batch allocations, and profile cards ({filteredStudents.length} Students)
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

            <Button variant="outline" size="sm" className="gap-1.5">
              <Download size={14} />
              <span>Export CSV</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card className="overflow-hidden">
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
            {filteredStudents.map((s) => (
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
