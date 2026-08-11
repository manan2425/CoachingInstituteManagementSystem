"use client";

import { useState } from "react";
import { 
  Megaphone, 
  Send, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Bell, 
  Sparkles, 
  Clock, 
  Plus 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const initialNotices = [
  { id: 1, title: "Independence Day Holiday & Special Doubts Session Notice", audience: "All Students & Parents", category: "Holiday", date: "10 Aug 2026", sentCount: 1248, priority: "Normal" },
  { id: 2, title: "JEE Advanced Full-Length Mock Test #5 Rescheduled to Sunday", audience: "JEE Mastermind 2026 Batch", category: "Exam Alert", date: "08 Aug 2026", sentCount: 44, priority: "Urgent" },
  { id: 3, title: "Mandatory Parent-Teacher Meeting (PTM) for NEET Super 30", audience: "NEET Super 30 Parents", category: "PTM Notice", date: "05 Aug 2026", sentCount: 30, priority: "Urgent" },
  { id: 4, title: "New Physics & Chemistry DPP Solution Video Links Released", audience: "Class 12 Boards Rankers", category: "Academic", date: "02 Aug 2026", sentCount: 50, priority: "Normal" },
];

export default function AnnouncementsPage() {
  const [notices, setNotices] = useState(initialNotices);
  const [headline, setHeadline] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [targetAudience, setTargetAudience] = useState("All Students & Parents");
  const [category, setCategory] = useState("Exam Alert");
  const [isUrgent, setIsUrgent] = useState(false);

  const [dispatched, setDispatched] = useState(false);

  const handlePublishNotice = (e) => {
    e.preventDefault();
    if (!headline || !bodyText) return;

    setDispatched(true);
    setTimeout(() => {
      setNotices((prev) => [
        {
          id: Date.now(),
          title: headline,
          audience: targetAudience,
          category,
          date: new Date().toLocaleDateString(),
          sentCount: targetAudience === "All Students & Parents" ? 1248 : 45,
          priority: isUrgent ? "Urgent" : "Normal",
        },
        ...prev,
      ]);
      setHeadline("");
      setBodyText("");
      setDispatched(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Notices & Parent Broadcast Center</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Publish official announcements and dispatch instant SMS/WhatsApp parent circulars
          </p>
        </div>

        <Badge variant="ai" className="gap-1.5 px-3 py-1.5 text-xs">
          <Sparkles size={14} />
          WhatsApp API Gateway Connected
        </Badge>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Broadcast Form (Left Column) */}
        <Card className="lg:col-span-1 border-[#2563EB]/20">
          <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-[#2563EB] text-white">
                <Megaphone size={18} />
              </div>
              <div>
                <CardTitle className="text-base">Publish New Circular</CardTitle>
                <CardDescription className="text-[11px]">Send to mobile app & WhatsApp</CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-4 space-y-4">
            <form onSubmit={handlePublishNotice} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Notice Headline *</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Special Physics Masterclass on Sunday"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="font-bold text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Target Audience *</label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#2563EB] focus:outline-none"
                >
                  <option>All Students & Parents (1,248 contacts)</option>
                  <option>JEE Mastermind 2026 Batch</option>
                  <option>NEET Super 30 Batch</option>
                  <option>Class 10 Foundation Batch</option>
                  <option>Class 12 Boards Rankers</option>
                  <option>Faculty & Staff Only</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#0F172A] block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none"
                  >
                    <option>Exam Alert</option>
                    <option>Holiday Notice</option>
                    <option>PTM Notice</option>
                    <option>Academic Announcement</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#0F172A] block mb-1">Priority</label>
                  <button
                    type="button"
                    onClick={() => setIsUrgent(!isUrgent)}
                    className={`w-full h-10 rounded-xl font-bold text-xs border transition-colors flex items-center justify-center gap-1.5 ${
                      isUrgent
                        ? "bg-[#EF4444] text-white border-[#EF4444]"
                        : "bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]"
                    }`}
                  >
                    <AlertCircle size={14} />
                    <span>{isUrgent ? "URGENT" : "Normal"}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Notice Message Details *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Type official notice message here..."
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  className="w-full p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-sans text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <Button type="submit" variant="default" disabled={dispatched} className="w-full gap-2">
                {dispatched ? (
                  <>
                    <CheckCircle2 size={16} className="animate-bounce" />
                    <span>Broadcasting via WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Broadcast Notice Now</span>
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recent Notice Log (Right Column) */}
        <Card className="lg:col-span-2">
          <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-row items-center justify-between">
            <div>
              <CardTitle>Broadcasted Circulars Log</CardTitle>
              <CardDescription>Live record of sent institute announcements</CardDescription>
            </div>
            <Badge variant="default">{notices.length} Sent</Badge>
          </CardHeader>

          <CardContent className="divide-y divide-[#E2E8F0] p-0">
            {notices.map((n) => (
              <div key={n.id} className="p-4 space-y-2 hover:bg-[#F8FAFC] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant={n.priority === "Urgent" ? "destructive" : "default"}>
                      {n.priority}
                    </Badge>
                    <Badge variant="outline">{n.category}</Badge>
                  </div>
                  <span className="text-[11px] text-[#64748B] flex items-center gap-1 font-medium">
                    <Clock size={12} /> {n.date}
                  </span>
                </div>

                <h4 className="font-extrabold text-sm text-[#0F172A] leading-snug">{n.title}</h4>

                <div className="flex items-center justify-between pt-1 text-xs text-[#64748B]">
                  <span className="flex items-center gap-1 font-semibold text-[#2563EB]">
                    <Users size={14} /> Target: {n.audience}
                  </span>
                  <span className="font-bold text-[#10B981] flex items-center gap-1">
                    <CheckCircle2 size={14} /> Dispatched to {n.sentCount} recipients
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
