"use client";

import { useState } from "react";
import { 
  Sparkles, 
  Send, 
  Copy, 
  CheckCircle2, 
  Bot, 
  MessageSquare, 
  TrendingUp
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function AiAssistantPage() {
  const [selectedTool, setSelectedTool] = useState("parentMessage");
  const [studentName, setStudentName] = useState("Aarav Sharma");
  const [batchName, setBatchName] = useState("JEE Mastermind 2026");
  const [absentSubject, setAbsentSubject] = useState("Organic Chemistry");
  const [generatedText, setGeneratedText] = useState(
    `Dear Parents of Aarav Sharma,\n\nThis is an automated alert from EduLeap Coaching Institute. Aarav was absent from today's critical JEE Mastermind lecture on "Organic Chemistry Reactions" (10 Aug 2026).\n\nPlease ensure regular attendance for optimal exam preparation. Backup lecture recorded links have been sent to student email.\n\nRegards,\nEduLeap Academic Desk`
  );
  const [copied, setCopied] = useState(false);
  const [dispatched, setDispatched] = useState(false);

  const handleGenerate = (tool = selectedTool) => {
    if (tool === "parentMessage") {
      setGeneratedText(
        `Dear Parents of ${studentName},\n\nThis is an automated notification from EduLeap Coaching Institute. ${studentName} was absent for today's ${batchName} session focusing on ${absentSubject}.\n\nConsistent attendance is crucial for JEE/NEET rank building. Please contact director's office if you have any questions.\n\nWarm regards,\nEduLeap Director Office`
      );
    } else if (tool === "feeReminder") {
      setGeneratedText(
        `Respected Parent of ${studentName},\n\nGreetings from EduLeap Coaching Institute. This is a gentle reminder regarding the pending 2nd installment for ${batchName} batch.\n\nKindly complete the fee payment by 15th August to ensure uninterrupted study material access.\n\nPay online at: https://eduleap.edu/pay\n\nThank you,\nEduLeap Accounts Team`
      );
    } else if (tool === "performanceInsight") {
      setGeneratedText(
        `AI Performance Prediction Analysis for ${studentName} (${batchName}):\n\n- Latest Physics Mock Score: 88/100 (Top 5% in Batch)\n- Organic Chemistry Score: 74/100 (Needs revision on Reaction Mechanisms)\n- Projected All India Rank (AIR): 1,200 - 1,800\n- Recommended Action: Attend Friday doubt clearing session with Prof. H.C. Verma.`
      );
    }
  };

  const handleTabChange = (value) => {
    setSelectedTool(value);
    handleGenerate(value);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDispatch = () => {
    setDispatched(true);
    setTimeout(() => setDispatched(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* AI Header Banner */}
      <div className="bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] rounded-2xl p-6 text-white shadow-xl shadow-[#7C3AED]/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-white/20 text-white border-none gap-1 uppercase tracking-wider">
              <Sparkles size={12} />
              EduLeap AI Intelligence Suite
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold mt-1 tracking-tight">AI Smart Communication & Analytics</h1>
          <p className="text-xs text-purple-100 mt-1 max-w-xl">
            Automated WhatsApp parent message writer, predictive rank analyzer, and fee reminder generator
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Tool Selector & Inputs */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs uppercase tracking-wider text-[#64748B]">Select AI Utility</CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <Tabs value={selectedTool} onValueChange={handleTabChange} className="w-full">
                <TabsList className="grid grid-cols-1 h-auto space-y-1 bg-transparent p-0 border-none">
                  <TabsTrigger
                    value="parentMessage"
                    className="justify-start gap-2.5 p-3 rounded-xl data-[state=active]:bg-[#7C3AED] data-[state=active]:text-white text-left font-bold text-xs"
                  >
                    <MessageSquare size={16} />
                    <div>
                      <p>Parent Attendance Alert</p>
                      <p className="text-[10px] font-normal opacity-80">WhatsApp SMS draft generator</p>
                    </div>
                  </TabsTrigger>

                  <TabsTrigger
                    value="feeReminder"
                    className="justify-start gap-2.5 p-3 rounded-xl data-[state=active]:bg-[#7C3AED] data-[state=active]:text-white text-left font-bold text-xs"
                  >
                    <Send size={16} />
                    <div>
                      <p>Fee Due Reminder</p>
                      <p className="text-[10px] font-normal opacity-80">Gentle payment recovery message</p>
                    </div>
                  </TabsTrigger>

                  <TabsTrigger
                    value="performanceInsight"
                    className="justify-start gap-2.5 p-3 rounded-xl data-[state=active]:bg-[#7C3AED] data-[state=active]:text-white text-left font-bold text-xs"
                  >
                    <TrendingUp size={16} />
                    <div>
                      <p>Student Rank Predictor</p>
                      <p className="text-[10px] font-normal opacity-80">AI test score diagnostic report</p>
                    </div>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {/* Context Form */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs text-[#0F172A]">Target Student Context</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              <div>
                <label className="text-xs font-semibold text-[#64748B] block mb-1">Student Name</label>
                <Input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#64748B] block mb-1">Assigned Batch</label>
                <Input
                  type="text"
                  value={batchName}
                  onChange={(e) => setBatchName(e.target.value)}
                  className="font-bold"
                />
              </div>

              {selectedTool === "parentMessage" && (
                <div>
                  <label className="text-xs font-semibold text-[#64748B] block mb-1">Lecture Missed</label>
                  <Input
                    type="text"
                    value={absentSubject}
                    onChange={(e) => setAbsentSubject(e.target.value)}
                    className="font-bold"
                  />
                </div>
              )}

              <Button variant="ai" onClick={() => handleGenerate(selectedTool)} className="w-full gap-2 mt-2">
                <Sparkles size={16} />
                <span>Generate AI Draft</span>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: AI Output Window */}
        <Card variant="ai" className="lg:col-span-2 flex flex-col justify-between">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2">
              <Bot size={20} className="text-[#7C3AED]" />
              <CardTitle className="text-base">AI Generated Smart Draft</CardTitle>
            </div>
            <Badge variant="ai">Ready for Dispatch</Badge>
          </CardHeader>

          <CardContent className="space-y-4">
            <textarea
              rows={8}
              value={generatedText}
              onChange={(e) => setGeneratedText(e.target.value)}
              className="w-full p-4 bg-white border border-[#E9D5FF] rounded-2xl text-xs font-mono leading-relaxed text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 shadow-2xs"
            />

            <div className="flex items-center justify-between pt-2 border-t border-[#E9D5FF]">
              <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1.5">
                {copied ? <CheckCircle2 size={14} className="text-[#10B981]" /> : <Copy size={14} />}
                <span>{copied ? "Copied to Clipboard!" : "Copy Text"}</span>
              </Button>

              <Button variant="ai" size="sm" onClick={handleDispatch} className="gap-2">
                {dispatched ? <CheckCircle2 size={16} /> : <Send size={16} />}
                <span>{dispatched ? "Dispatched to WhatsApp!" : "Send via EduLeap API"}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
