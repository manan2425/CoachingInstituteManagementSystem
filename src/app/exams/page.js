"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  Trophy, 
  Award, 
  Calendar, 
  TrendingUp, 
  Plus, 
  Search, 
  Filter, 
  BarChart2, 
  Sparkles, 
  Send,
  Download,
  Loader2 
} from "lucide-react";
import MarksEntryModal from "@/components/modals/MarksEntryModal";
import ScheduleExamModal from "@/components/modals/ScheduleExamModal";
import { exportToCsv } from "@/lib/export-utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ExamsPage() {
  const [exams, setExams] = useState([]);
  const [results, setResults] = useState([]);
  const [isMarksModalOpen, setIsMarksModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [loading, setLoading] = useState(true);


  const fetchExams = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (selectedBatch && selectedBatch !== "All") params.append("batch", selectedBatch);

      const res = await fetch(`/api/exams?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (json.data.exams) setExams(json.data.exams);
          if (json.data.results) setResults(json.data.results);
        }
      }
    } catch (err) {
      console.error("Failed to load exams:", err);
    } finally {
      setLoading(false);
    }
  }, [search, selectedBatch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchExams();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchExams]);


  const handleSaveMarks = async (newResult) => {
    if (newResult) {
      setResults((prev) => [
        {
          id: Date.now().toString(),
          rollNo: newResult.studentRoll || "EL-4082",
          studentName: newResult.studentName || "Student",
          batch: newResult.batch || "JEE Mastermind 2026",
          testName: newResult.testName || "Mock Test",
          physics: Number(newResult.physicsMarks) || 0,
          chem: Number(newResult.chemMarks) || 0,
          math: Number(newResult.mathMarks) || 0,
          total: Number(newResult.totalScore) || 0,
          max: Number(newResult.maxMarks) || 300,
          percentile: newResult.percentage || "98.5%",
          rank: newResult.rank || 1,
        },
        ...prev,
      ]);
    }
    try {
      await fetch("/api/exams/marks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newResult),
      });
      fetchExams();
    } catch (err) {
      console.error("Save marks error:", err);
    }
  };


  const handleShareScorecardWhatsApp = (r) => {
    const text = encodeURIComponent(
      `Dear Parent,\n\nOfficial Test Performance Report Card for ${r.studentName} (${r.rollNo}):\nTest: ${r.testName}\nTotal Score: ${r.total} / ${r.max}\nPercentile: ${r.percentile}\nBatch Rank: #${r.rank}\n\nEduLeap Coaching Academy.`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const handleExportResultsCSV = () => {
    exportToCsv(
      "EduLeap_Exam_Scorecards",
      [
        { label: "Roll No", key: "rollNo" },
        { label: "Student Name", key: "studentName" },
        { label: "Batch", key: "batch" },
        { label: "Test Name", key: "testName" },
        { label: "Physics", key: "physics" },
        { label: "Chemistry", key: "chem" },
        { label: "Math/Biology", key: "math" },
        { label: "Total Score", key: (r) => `${r.total} / ${r.max}` },
        { label: "Percentile", key: "percentile" },
        { label: "Rank", key: "rank" },
      ],
      results
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Exams, Test Series & Rank Analytics</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Schedule JEE/NEET mock exams, enter student marks, and view batch rank leaderboards
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ai" onClick={() => setIsMarksModalOpen(true)} className="gap-2">
            <Award size={16} />
            <span>Enter Student Marks</span>
          </Button>
          <Button variant="default" onClick={() => setIsScheduleModalOpen(true)} className="gap-2">
            <Plus size={16} />
            <span>Schedule New Test</span>
          </Button>
        </div>
      </div>

      {/* Top Banner Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Batch Toppers */}
        <Card variant="ai" className="bg-gradient-to-br from-white to-[#FAF5FF] border-[#E9D5FF]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-[#7C3AED] text-white">
                <Trophy size={18} />
              </div>
              <CardTitle className="text-base">Top 3 All-India Rankers</CardTitle>
            </div>
            <Badge variant="ai">AUGUST MOCK</Badge>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <div className="p-2.5 bg-white rounded-xl border border-[#E9D5FF] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-[#7C3AED] text-white font-bold text-xs">AS</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-xs text-[#0F172A]">Ananya Roy</p>
                  <p className="text-[10px] text-[#64748B]">NEET Super 30 • EL-4083</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-extrabold text-xs text-[#7C3AED]">680 / 720</span>
                <span className="text-[10px] text-[#10B981] font-bold block">AIR #1</span>
              </div>
            </div>

            <div className="p-2.5 bg-white rounded-xl border border-[#E9D5FF] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-[#2563EB] text-white font-bold text-xs">AS</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-xs text-[#0F172A]">Aarav Sharma</p>
                  <p className="text-[10px] text-[#64748B]">JEE Mastermind • EL-4082</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-extrabold text-xs text-[#2563EB]">266 / 300</span>
                <span className="text-[10px] text-[#10B981] font-bold block">AIR #4</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Upcoming Mock Schedule */}
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>Active & Upcoming Test Series</CardTitle>
              <CardDescription>Scheduled mock tests for JEE, NEET, & Board exams</CardDescription>
            </div>
            <Badge variant="default">{exams.length} Active Tests</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {exams.map((ex) => (
                <div key={ex.id} className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Badge variant={ex.status === "Completed" ? "success" : "warning"}>
                      {ex.status}
                    </Badge>
                    <span className="text-[10px] text-[#64748B] flex items-center gap-1 font-semibold">
                      <Calendar size={11} /> {ex.date}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-[#0F172A] leading-snug">{ex.title}</h4>
                  <p className="text-[11px] text-[#64748B]">{ex.batch}</p>

                  <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-[11px]">
                    <span className="text-[#64748B]">Max Marks: <strong className="text-[#0F172A]">{ex.maxMarks}</strong></span>
                    <span className="text-[#64748B]">Avg Score: <strong className="text-[#2563EB]">{ex.avgScore}</strong></span>
                  </div>
                </div>
              ))}
            </div>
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
              placeholder="Search test result by student name, roll no, or test title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#F8FAFC]"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A]">
              <Filter size={14} className="text-[#2563EB]" />
              <span>Batch Filter:</span>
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

            <Button variant="outline" size="sm" onClick={handleExportResultsCSV} className="gap-1.5">
              <Download size={14} />
              <span>Export CSV</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Scorecards Table */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <CardTitle>Recent Student Scorecards & Percentiles</CardTitle>
        </CardHeader>
        {loading && results.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-[#7C3AED]" />
            <p className="text-xs text-[#64748B] font-semibold">Loading student scorecards and rank data...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll No</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Test Name & Batch</TableHead>
                <TableHead className="text-center">Physics</TableHead>
                <TableHead className="text-center">Chemistry</TableHead>
                <TableHead className="text-center">Math/Bio</TableHead>
                <TableHead className="text-right">Total Score</TableHead>
                <TableHead className="text-center">Percentile</TableHead>
                <TableHead className="text-center">Batch Rank</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>
                    <Badge variant="default">{r.rollNo}</Badge>
                  </TableCell>
                  <TableCell className="font-bold text-[#0F172A]">{r.studentName}</TableCell>
                  <TableCell>
                    <p className="font-semibold text-xs text-[#0F172A]">{r.testName}</p>
                    <p className="text-[10px] text-[#64748B]">{r.batch}</p>
                  </TableCell>
                  <TableCell className="text-center font-semibold text-xs">{r.physics}</TableCell>
                  <TableCell className="text-center font-semibold text-xs">{r.chem}</TableCell>
                  <TableCell className="text-center font-semibold text-xs">{r.math}</TableCell>
                  <TableCell className="text-right font-extrabold text-[#2563EB]">
                    {r.total} / {r.max}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="ai">{r.percentile}</Badge>
                  </TableCell>
                  <TableCell className="text-center font-bold text-[#10B981]">
                    Rank #{r.rank}
                  </TableCell>
                  <TableCell className="text-center">
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => handleShareScorecardWhatsApp(r)}
                      className="bg-[#25D366] hover:bg-[#128C7E] text-white text-xs gap-1"
                      title="Send Scorecard on WhatsApp"
                    >
                      <Send size={12} />
                      <span>WhatsApp</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <MarksEntryModal
        isOpen={isMarksModalOpen}
        onClose={() => setIsMarksModalOpen(false)}
        onSaveMarks={handleSaveMarks}
      />

      <ScheduleExamModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onExamScheduled={(scheduledData) => {
          if (scheduledData) {
            setExams((prev) => [
              {
                id: scheduledData.id || Date.now().toString(),
                title: scheduledData.title,
                batch: scheduledData.batch,
                date: scheduledData.date,
                totalAppeared: 0,
                maxMarks: scheduledData.maxMarks || 300,
                avgScore: "-",
                highestScore: "-",
                status: scheduledData.status || "Scheduled",
              },
              ...prev,
            ]);
          }
          fetchExams();
        }}
      />
    </div>
  );
}


