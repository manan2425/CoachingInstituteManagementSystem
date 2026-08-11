"use client";

import { useState } from "react";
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
  Send 
} from "lucide-react";
import MarksEntryModal from "@/components/modals/MarksEntryModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const initialExams = [
  { id: 1, title: "JEE Advanced Mock Test #4", batch: "JEE Mastermind 2026", date: "05 Aug 2026", totalAppeared: 42, maxMarks: 300, avgScore: "214", highestScore: "286", status: "Completed" },
  { id: 2, title: "NEET Grand All-India Mock #2", batch: "NEET Super 30", date: "08 Aug 2026", totalAppeared: 28, maxMarks: 720, avgScore: "580", highestScore: "695", status: "Completed" },
  { id: 3, title: "Physics Weekly Mechanics Quiz", batch: "Class 12 Boards Rankers", date: "12 Aug 2026", totalAppeared: 0, maxMarks: 100, avgScore: "-", highestScore: "-", status: "Scheduled" },
  { id: 4, title: "Class 10 Algebra & Geometry Mid-Term", batch: "Class 10 Foundation", date: "16 Aug 2026", totalAppeared: 0, maxMarks: 100, avgScore: "-", highestScore: "-", status: "Scheduled" },
];

const initialResults = [
  { id: 101, rollNo: "EL-4082", studentName: "Aarav Sharma", batch: "JEE Mastermind 2026", testName: "JEE Advanced Mock #4", physics: 92, chem: 88, math: 86, total: 266, max: 300, percentile: "98.8%", rank: "1" },
  { id: 102, rollNo: "EL-4083", studentName: "Ananya Roy", batch: "NEET Super 30", testName: "NEET Grand Mock #2", physics: 165, chem: 170, math: 345, total: 680, max: 720, percentile: "99.2%", rank: "1" },
  { id: 103, rollNo: "EL-5520", studentName: "Kshitij Gupta", batch: "JEE Mastermind 2026", testName: "JEE Advanced Mock #4", physics: 85, chem: 82, math: 79, total: 246, max: 300, percentile: "96.4%", rank: "2" },
  { id: 104, rollNo: "EL-4080", studentName: "Rohan Verma", batch: "Class 10 Foundation", testName: "Foundation Monthly Test", physics: 88, chem: 84, math: 90, total: 262, max: 300, percentile: "97.1%", rank: "1" },
];

export default function ExamsPage() {
  const [exams] = useState(initialExams);
  const [results, setResults] = useState(initialResults);
  const [isMarksModalOpen, setIsMarksModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("All");

  const handleSaveMarks = (newResult) => {
    setResults((prev) => [
      {
        id: Date.now(),
        rollNo: newResult.studentRoll,
        studentName: newResult.studentRoll === "EL-4082" ? "Aarav Sharma" : "Student " + newResult.studentRoll,
        batch: newResult.batch,
        testName: newResult.testName,
        physics: Number(newResult.physicsMarks),
        chem: Number(newResult.chemMarks),
        math: Number(newResult.mathMarks),
        total: newResult.totalScore,
        max: 300,
        percentile: `${newResult.percentage}%`,
        rank: Math.floor(Math.random() * 5) + 1,
      },
      ...prev,
    ]);
  };

  const handleShareScorecardWhatsApp = (r) => {
    const text = encodeURIComponent(
      `Dear Parent,\n\nOfficial Test Performance Report Card for ${r.studentName} (${r.rollNo}):\nTest: ${r.testName}\nTotal Score: ${r.total} / ${r.max}\nPercentile: ${r.percentile}\nBatch Rank: #${r.rank}\n\nEduLeap Coaching Academy.`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const filteredResults = results.filter((r) => {
    const matchesSearch =
      r.studentName.toLowerCase().includes(search.toLowerCase()) ||
      r.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      r.testName.toLowerCase().includes(search.toLowerCase());
    const matchesBatch = selectedBatch === "All" || r.batch.includes(selectedBatch);
    return matchesSearch && matchesBatch;
  });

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
          <Button variant="default" className="gap-2">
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
            <Badge variant="default">4 Active Tests</Badge>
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
          </div>
        </CardContent>
      </Card>

      {/* Scorecards Table */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <CardTitle>Recent Student Scorecards & Percentiles</CardTitle>
        </CardHeader>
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
            {filteredResults.map((r) => (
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
      </Card>

      <MarksEntryModal
        isOpen={isMarksModalOpen}
        onClose={() => setIsMarksModalOpen(false)}
        onSaveMarks={handleSaveMarks}
      />
    </div>
  );
}
