"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  UserCheck, 
  Plus, 
  Search, 
  Filter, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  TrendingUp,
  Download,
  Loader2 
} from "lucide-react";
import InquiryModal from "@/components/modals/InquiryModal";
import AdmissionModal from "@/components/modals/AdmissionModal";
import { exportToCsv } from "@/lib/export-utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function EnquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchInquiries = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (statusFilter && statusFilter !== "All") params.append("status", statusFilter);

      const res = await fetch(`/api/enquiries?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setInquiries(json.data);
        }
      }
    } catch (err) {
      console.error("Failed to load inquiries:", err);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchInquiries();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchInquiries]);

  const handleExportInquiriesCSV = () => {
    exportToCsv(
      "EduLeap_Admission_Leads",
      [
        { label: "Inquiry Date", key: "date" },
        { label: "Student Name", key: "studentName" },
        { label: "Parent Name", key: "parentName" },
        { label: "Phone", key: "phone" },
        { label: "School / Class", key: "school" },
        { label: "Target Course", key: "targetCourse" },
        { label: "Follow-up Date", key: "followUpDate" },
        { label: "Status", key: "status" },
      ],
      inquiries
    );
  };



  const handleAddInquiry = async (newInquiry) => {
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newInquiry),
      });
      if (res.ok) {
        fetchInquiries();
      }
    } catch (err) {
      console.error("Add inquiry error:", err);
    }
  };

  const handleConvertLead = (id) => {
    setInquiries((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "Converted" } : i))
    );
    setIsAdmissionModalOpen(true);
  };

  const newCount = inquiries.filter((i) => i.status === "New Lead").length;
  const demoCount = inquiries.filter((i) => i.status === "Demo Scheduled").length;
  const convertedCount = inquiries.filter((i) => i.status === "Converted").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Inquiries & Admission Leads Desk</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Capture walk-in inquiries, schedule parent counseling, and track conversion rates ({inquiries.length} Total Leads)
          </p>
        </div>

        <Button onClick={() => setIsInquiryModalOpen(true)} className="gap-2">
          <Plus size={16} />
          <span>Log Walk-in Inquiry</span>
        </Button>
      </div>

      {/* KPI Pipeline Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-[#2563EB]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">New Inquiries (This Week)</span>
            <div className="mt-2 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#0F172A]">{newCount + 12}</h3>
              <Badge variant="default">14 Pending Follow-up</Badge>
            </div>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Walk-ins & website forms</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#7C3AED]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Demo Classes Scheduled</span>
            <div className="mt-2 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#7C3AED]">{demoCount + 8}</h3>
              <Badge variant="ai">High Conversion</Badge>
            </div>
            <p className="text-xs text-[#64748B] mt-1 font-medium">Scheduled for August 12-16</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#10B981]">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Conversion Rate</span>
            <div className="mt-2 flex items-baseline justify-between">
              <h3 className="text-2xl font-extrabold text-[#10B981]">68.4%</h3>
              <Badge variant="success" className="gap-1">
                <TrendingUp size={11} /> +4.2%
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] mt-1 font-medium">{convertedCount + 18} Students enrolled from leads</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <Input
              type="text"
              placeholder="Search by student name, phone, or interested course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#F8FAFC]"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A]">
              <Filter size={14} className="text-[#2563EB]" />
              <span>Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent focus:outline-none text-xs font-bold text-[#2563EB]"
              >
                <option value="All">All Lead Statuses</option>
                <option value="New Lead">New Lead</option>
                <option value="Counseling Done">Counseling Done</option>
                <option value="Demo Scheduled">Demo Scheduled</option>
                <option value="Converted">Converted to Student</option>
              </select>
            </div>

            <Button variant="outline" size="sm" onClick={handleExportInquiriesCSV} className="gap-1.5">
              <Download size={14} />
              <span>Export CSV</span>
            </Button>
          </div>

        </CardContent>
      </Card>

      {/* Inquiries Table */}
      <Card className="overflow-hidden">
        {loading && inquiries.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-[#2563EB]" />
            <p className="text-xs text-[#64748B] font-semibold">Loading admission inquiries...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Inquiry Date</TableHead>
                <TableHead>Prospective Student & Parent</TableHead>
                <TableHead>Current School / Class</TableHead>
                <TableHead>Interested Stream</TableHead>
                <TableHead>Follow-up Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="text-xs text-[#64748B] font-semibold">{item.date}</TableCell>

                  <TableCell>
                    <p className="font-bold text-[#0F172A]">{item.studentName}</p>
                    <p className="text-[11px] text-[#64748B] flex items-center gap-1 mt-0.5">
                      <Phone size={10} /> {item.phone} ({item.parentName})
                    </p>
                  </TableCell>

                  <TableCell className="text-xs">{item.school}</TableCell>

                  <TableCell>
                    <Badge variant="default">{item.targetCourse}</Badge>
                  </TableCell>

                  <TableCell>
                    <span className="text-xs font-bold text-[#2563EB] flex items-center gap-1">
                      <Calendar size={12} /> {item.followUpDate}
                    </span>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        item.status === "Converted"
                          ? "success"
                          : item.status === "Demo Scheduled"
                          ? "ai"
                          : "outline"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-center">
                    {item.status === "Converted" ? (
                      <Badge variant="success" className="gap-1">
                        <CheckCircle2 size={11} /> Enrolled
                      </Badge>
                    ) : (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleConvertLead(item.id)}
                        className="gap-1.5"
                      >
                        <span>Convert to Admission</span>
                        <ArrowRight size={12} />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        onAddInquiry={handleAddInquiry}
      />

      <AdmissionModal
        isOpen={isAdmissionModalOpen}
        onClose={() => setIsAdmissionModalOpen(false)}
      />
    </div>
  );
}
