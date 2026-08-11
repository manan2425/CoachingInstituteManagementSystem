"use client";

import { useState } from "react";
import { 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Download, 
  Plus, 
  Sparkles, 
  FolderKanban, 
  Send 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

const initialBatchesSyllabus = [
  {
    id: 1,
    batchTitle: "JEE Mastermind 2026",
    stream: "IIT-JEE Advanced",
    physicsProgress: 78,
    chemProgress: 65,
    mathProgress: 82,
    totalChaptersCompleted: 24,
    totalChapters: 32,
    nextChapter: "Rotational Dynamics & Torque",
    faculty: "Prof. H.C. Verma & Er. Amit Kumar",
  },
  {
    id: 2,
    batchTitle: "NEET Super 30",
    stream: "NEET Medical Achievers",
    physicsProgress: 70,
    chemProgress: 75,
    mathProgress: 88, // Biology
    totalChaptersCompleted: 26,
    totalChapters: 30,
    nextChapter: "Human Physiology & Genetics",
    faculty: "Dr. Ananya Sen & Dr. Rastogi",
  },
  {
    id: 3,
    batchTitle: "Class 10 Foundation",
    stream: "CBSE / ICSE Boards",
    physicsProgress: 85,
    chemProgress: 80,
    mathProgress: 90,
    totalChaptersCompleted: 18,
    totalChapters: 21,
    nextChapter: "Quadratic Equations & Electricity",
    faculty: "Er. Amit Kumar & Ms. Simran",
  },
];

const initialStudyMaterials = [
  { id: 1, title: "DPP #14 - Rotational Mechanics Advanced Problems", batch: "JEE Mastermind 2026", subject: "Physics", format: "PDF Module", dateDispatched: "08 Aug 2026", downloads: 44 },
  { id: 2, title: "Organic Chemistry Reaction Mechanism Booklet", batch: "NEET Super 30", subject: "Chemistry", format: "Printed Book + PDF", dateDispatched: "05 Aug 2026", downloads: 29 },
  { id: 3, title: "Class 10 Trigonometry Formula Sheet & 100 PYQs", batch: "Class 10 Foundation", subject: "Mathematics", format: "Handout Sheet", dateDispatched: "02 Aug 2026", downloads: 38 },
];

export default function SyllabusPage() {
  const [syllabusList] = useState(initialBatchesSyllabus);
  const [materials, setMaterials] = useState(initialStudyMaterials);
  const [dispatched, setDispatched] = useState(false);

  const handleDispatchNewDPP = () => {
    setDispatched(true);
    setTimeout(() => {
      setMaterials((prev) => [
        {
          id: Date.now(),
          title: `DPP #${Math.floor(15 + Math.random() * 10)} - Revision Test Pack`,
          batch: "JEE Mastermind 2026",
          subject: "Physics & Chemistry",
          format: "PDF Module",
          dateDispatched: new Date().toLocaleDateString(),
          downloads: 0,
        },
        ...prev,
      ]);
      setDispatched(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Syllabus Tracker & Study Material Desk</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Monitor batch-wise subject completion percentages and dispatch DPPs & module books
          </p>
        </div>

        <Button onClick={handleDispatchNewDPP} className="gap-2">
          {dispatched ? <CheckCircle2 size={16} /> : <Plus size={16} />}
          <span>{dispatched ? "Dispatching DPP..." : "Dispatch New DPP / Module"}</span>
        </Button>
      </div>

      {/* Batch Syllabus Progress Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {syllabusList.map((b) => {
          const overallProgress = Math.round(
            (b.physicsProgress + b.chemProgress + b.mathProgress) / 3
          );

          return (
            <Card key={b.id} className="space-y-4">
              <CardHeader className="flex flex-row items-start justify-between pb-2 border-b-0">
                <div>
                  <Badge variant="default" className="uppercase tracking-wider">
                    {b.stream}
                  </Badge>
                  <CardTitle className="text-base mt-1.5">{b.batchTitle}</CardTitle>
                  <CardDescription className="text-[11px] mt-0.5">{b.faculty}</CardDescription>
                </div>
                <Badge variant="ai" className="text-xs font-bold">
                  {overallProgress}% Done
                </Badge>
              </CardHeader>

              <CardContent className="space-y-3.5 pt-0">
                {/* Subject Completion Bars */}
                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#64748B]">Physics</span>
                      <span className="text-[#2563EB]">{b.physicsProgress}%</span>
                    </div>
                    <Progress value={b.physicsProgress} colorClass="bg-[#2563EB]" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#64748B]">Chemistry</span>
                      <span className="text-[#10B981]">{b.chemProgress}%</span>
                    </div>
                    <Progress value={b.chemProgress} colorClass="bg-[#10B981]" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#64748B]">Mathematics / Biology</span>
                      <span className="text-[#7C3AED]">{b.mathProgress}%</span>
                    </div>
                    <Progress value={b.mathProgress} colorClass="bg-[#7C3AED]" />
                  </div>
                </div>

                <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-1">
                  <span className="text-[10px] text-[#64748B] font-bold uppercase block">Current Active Topic</span>
                  <p className="text-xs font-bold text-[#0F172A]">{b.nextChapter}</p>
                  <p className="text-[10px] text-[#64748B]">
                    Chapter {b.totalChaptersCompleted} of {b.totalChapters} finished
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Dispatched Study Materials & DPP Table */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-row items-center justify-between">
          <div>
            <CardTitle>Dispatched DPPs, Modules & Study Materials</CardTitle>
            <CardDescription>Daily practice problems and digital study packs sent to students</CardDescription>
          </div>
          <Badge variant="default">{materials.length} Active Modules</Badge>
        </CardHeader>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Material Title & Particulars</TableHead>
              <TableHead>Target Batch</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Format Type</TableHead>
              <TableHead>Date Dispatched</TableHead>
              <TableHead className="text-right">Student Downloads</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {materials.map((m) => (
              <TableRow key={m.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                      <FileText size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-xs text-[#0F172A]">{m.title}</p>
                      <p className="text-[10px] text-[#64748B]">EduLeap Official Material</p>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="text-xs font-semibold text-[#0F172A]">{m.batch}</TableCell>

                <TableCell>
                  <Badge variant="outline">{m.subject}</Badge>
                </TableCell>

                <TableCell className="text-xs text-[#64748B]">{m.format}</TableCell>

                <TableCell className="text-xs font-semibold text-[#2563EB]">{m.dateDispatched}</TableCell>

                <TableCell className="text-right font-extrabold text-[#10B981]">
                  {m.downloads} Students
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
