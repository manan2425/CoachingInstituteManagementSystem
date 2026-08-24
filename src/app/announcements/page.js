"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  Megaphone, 
  Send, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Bell, 
  Sparkles, 
  Clock, 
  Plus, 
  Loader2 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function AnnouncementsPage() {
  const [notices, setNotices] = useState([]);
  const [headline, setHeadline] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [targetAudience, setTargetAudience] = useState("All Students & Parents");
  const [category, setCategory] = useState("Exam Alert");
  const [isUrgent, setIsUrgent] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchNotices = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/announcements");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setNotices(json.data);
        }
      }
    } catch (err) {
      console.error("Failed to load announcements:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);


  const handlePublishNotice = async (e) => {
    e.preventDefault();
    if (!headline || !bodyText) return;

    setDispatched(true);
    try {
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: headline,
          message: bodyText,
          audience: targetAudience,
          category,
          priority: isUrgent ? "Urgent" : "Normal",
        }),
      });

      if (res.ok) {
        setHeadline("");
        setBodyText("");
        fetchNotices();
      }
    } catch (err) {
      console.error("Publish notice error:", err);
    } finally {
      setDispatched(false);
    }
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
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-[#0F172A] block">Notice Message Details *</label>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!headline) {
                        alert("Please enter a notice headline first.");
                        return;
                      }
                      try {
                        const res = await fetch("/api/ai/draft", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            tool: "parentMessage",
                            studentName: "Students & Parents",
                            batchName: targetAudience,
                            absentSubject: headline,
                          }),
                        });
                        if (res.ok) {
                          const json = await res.json();
                          if (json.data?.draft) {
                            setBodyText(json.data.draft);
                          }
                        }
                      } catch {
                        setBodyText(`Dear Parents and Students,\n\nThis is an official announcement from EduLeap Coaching Academy regarding: "${headline}".\n\nPlease make note of this circular and adhere to the scheduled academic guidelines.\n\nRegards,\nAcademic Administration`);
                      }
                    }}
                    className="text-[11px] font-bold text-[#7C3AED] hover:underline flex items-center gap-1"
                  >
                    <Sparkles size={12} />
                    <span>Auto-Draft with AI</span>
                  </button>
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Type official notice message here or click Auto-Draft with AI..."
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

          {loading && notices.length === 0 ? (
            <div className="p-12 flex flex-col items-center justify-center space-y-3">
              <Loader2 size={32} className="animate-spin text-[#2563EB]" />
              <p className="text-xs text-[#64748B] font-semibold">Loading notices...</p>
            </div>
          ) : (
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
          )}
        </Card>
      </div>
    </div>
  );
}
