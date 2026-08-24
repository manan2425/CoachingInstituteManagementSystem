"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Save, 
  Calendar,
  Send,
  GraduationCap,
  Loader2
} from "lucide-react";
import StudentIdCardModal from "@/components/modals/StudentIdCardModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function AttendancePage() {
  const [date, setDate] = useState("2026-08-10");
  const [batch, setBatch] = useState("JEE Mastermind 2026");
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({
    presentCount: 4,
    absentCount: 2,
    lateCount: 1,
    total: 6,
    attendanceRate: 67,
  });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedStudentForBadge, setSelectedStudentForBadge] = useState(null);

  const fetchAttendance = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ date, batch });
      const res = await fetch(`/api/attendance?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (json.data.students) setStudents(json.data.students);
          if (json.data.stats) setStats(json.data.stats);
        }
      }
    } catch (err) {
      console.error("Failed to load attendance:", err);
    } finally {
      setLoading(false);
    }
  }, [date, batch]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);


  const toggleStatus = (id, newStatus) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
  };

  const handleSendWhatsAppAbsentAlert = (student) => {
    const text = encodeURIComponent(
      `Dear Parent of ${student.name},\n\nThis is an automated attendance notification from EduLeap Coaching Academy. ${student.name} (${student.rollNo}) was ABSENT for today's ${batch} session on ${date}.\n\nPlease ensure regular lecture attendance for optimal result building.`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const presentCount = students.filter((s) => s.status === "Present").length;
  const absentCount = students.filter((s) => s.status === "Absent").length;
  const lateCount = students.filter((s) => s.status === "Late").length;
  const total = students.length;

  const handleSave = async () => {
    try {
      setSaved(true);
      await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          batch,
          date,
          records: students.map((s) => ({
            studentId: s.id,
            rollNo: s.rollNo,
            status: s.status,
          })),
        }),
      });
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error("Save attendance error:", err);
      setSaved(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Daily Attendance Marker</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Mark daily lecture attendance and automatically dispatch parent SMS & WhatsApp notifications
          </p>
        </div>

        <Button variant="success" onClick={handleSave} className="gap-2">
          {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
          <span>{saved ? "Attendance Saved!" : "Save & Notify Parents"}</span>
        </Button>
      </div>

      {/* Date & Batch Selector Bar */}
      <Card>
        <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div>
            <label className="text-xs font-bold text-[#64748B] block mb-1">Lecture Date</label>
            <div className="relative">
              <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#2563EB]" />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="pl-9 font-bold bg-[#F8FAFC]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#64748B] block mb-1">Target Batch</label>
            <select
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
              className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#2563EB] focus:outline-none"
            >
              <option>JEE Mastermind 2026</option>
              <option>NEET Super 30</option>
              <option>Class 10 Foundation</option>
              <option>Class 12 Boards Rankers</option>
            </select>
          </div>

          {/* Live Attendance Stats */}
          <div className="bg-[#F8FAFC] p-2 rounded-xl border border-[#E2E8F0] flex items-center justify-around text-center">
            <div>
              <span className="text-[10px] text-[#64748B] font-bold block">PRESENT</span>
              <span className="text-sm font-extrabold text-[#10B981]">{presentCount}</span>
            </div>
            <div className="h-6 w-[1px] bg-[#E2E8F0]" />
            <div>
              <span className="text-[10px] text-[#64748B] font-bold block">ABSENT</span>
              <span className="text-sm font-extrabold text-[#EF4444]">{absentCount}</span>
            </div>
            <div className="h-6 w-[1px] bg-[#E2E8F0]" />
            <div>
              <span className="text-[10px] text-[#64748B] font-bold block">LATE</span>
              <span className="text-sm font-extrabold text-[#F59E0B]">{lateCount}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Attendance List */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-[#F8FAFC] flex flex-row items-center justify-between">
          <CardTitle>Batch Roll Call ({batch})</CardTitle>
          <Badge variant="default">
            {total > 0 ? Math.round((presentCount / total) * 100) : 0}% Attendance Rate
          </Badge>
        </CardHeader>

        {loading && students.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-[#2563EB]" />
            <p className="text-xs text-[#64748B] font-semibold">Loading batch attendance roster...</p>
          </div>
        ) : (
          <CardContent className="divide-y divide-[#E2E8F0] p-0">
            {students.map((s) => (
              <div key={s.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors">
                <div className="flex items-center gap-3">
                  <Badge variant="default">{s.rollNo}</Badge>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-[#0F172A]">{s.name}</h4>
                      <button
                        onClick={() => setSelectedStudentForBadge(s)}
                        className="text-[10px] text-[#2563EB] font-bold hover:underline flex items-center gap-0.5"
                      >
                        <GraduationCap size={12} /> Badge
                      </button>
                    </div>
                    <p className="text-xs text-[#64748B]">Batch Enrolled Student</p>
                  </div>
                </div>

                {/* Status Selector Buttons */}
                <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
                  <Button
                    variant={s.status === "Present" ? "success" : "ghost"}
                    size="sm"
                    onClick={() => toggleStatus(s.id, "Present")}
                    className="flex-1 sm:flex-initial gap-1.5"
                  >
                    <CheckCircle2 size={14} />
                    <span>Present</span>
                  </Button>

                  <Button
                    variant={s.status === "Absent" ? "destructive" : "ghost"}
                    size="sm"
                    onClick={() => toggleStatus(s.id, "Absent")}
                    className="flex-1 sm:flex-initial gap-1.5"
                  >
                    <XCircle size={14} />
                    <span>Absent</span>
                  </Button>

                  {s.status === "Absent" && (
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => handleSendWhatsAppAbsentAlert(s)}
                      className="bg-[#25D366] hover:bg-[#128C7E] text-white text-xs gap-1"
                      title="Send WhatsApp Absent Warning to Parent"
                    >
                      <Send size={12} />
                      <span>WhatsApp Alert</span>
                    </Button>
                  )}

                  <Button
                    variant={s.status === "Late" ? "warning" : "ghost"}
                    size="sm"
                    onClick={() => toggleStatus(s.id, "Late")}
                    className="flex-1 sm:flex-initial gap-1.5 bg-amber-500 text-white hover:bg-amber-600"
                  >
                    <Clock size={14} />
                    <span>Late</span>
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        )}
      </Card>

      <StudentIdCardModal
        isOpen={!!selectedStudentForBadge}
        onClose={() => setSelectedStudentForBadge(null)}
        student={selectedStudentForBadge}
      />
    </div>
  );
}
