"use client";

import { useState } from "react";
import { 
  X, 
  FileCheck, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  Download, 
  ExternalLink 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SubmissionsModal({ isOpen, onClose, assignment, submissions = [], onGrade }) {
  const [selectedSub, setSelectedSub] = useState(null);
  const [gradeText, setGradeText] = useState("48 / 50 (A+)");
  const [feedbackText, setFeedbackText] = useState("Excellent solution methodology and accurate steps!");

  if (!isOpen || !assignment) return null;

  const assignmentSubmissions = submissions.filter(
    (s) => s.assignmentTitle === assignment.title || s.assignmentId === assignment.id
  );

  const handleSaveGrade = (subId) => {
    if (onGrade) {
      onGrade(subId, gradeText, feedbackText);
    }
    setSelectedSub(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-[#E2E8F0] animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
              <FileCheck size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="default">{assignment.batch}</Badge>
                <Badge variant={assignment.status === "Active" ? "ai" : "success"}>
                  {assignment.status}
                </Badge>
              </div>
              <h3 className="font-extrabold text-[#0F172A] text-base mt-0.5">{assignment.title}</h3>
              <p className="text-xs text-[#64748B]">
                Subject: {assignment.subject} • Instructor: {assignment.instructor}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#E2E8F0] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Total Submissions Received: <strong className="text-[#0F172A]">{assignmentSubmissions.length > 0 ? assignmentSubmissions.length : assignment.submissionsCount}</strong></span>
            <span>Due Date: <strong className="text-[#2563EB]">{assignment.dueDate}</strong></span>
          </div>

          {assignmentSubmissions.length === 0 ? (
            <div className="p-8 text-center bg-[#F8FAFC] rounded-xl border border-dashed border-[#E2E8F0] space-y-2">
              <FileText size={32} className="mx-auto text-[#64748B]" />
              <p className="text-xs text-[#64748B] font-semibold">No direct submissions logged for this worksheet yet.</p>
              <p className="text-[11px] text-[#64748B]">All submitted files can also be viewed in the main Grade Ledger table below.</p>
            </div>
          ) : (
            <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl overflow-hidden">
              {assignmentSubmissions.map((sub) => (
                <div key={sub.id} className="p-4 bg-white hover:bg-[#F8FAFC] transition-colors space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Badge variant="default">{sub.rollNo}</Badge>
                      <h4 className="font-bold text-xs text-[#0F172A]">{sub.studentName}</h4>
                      <span className="text-[11px] text-[#64748B]">• Submitted: {sub.submissionDate}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`/api/assignments/file?filename=${encodeURIComponent(sub.filename)}&title=${encodeURIComponent(assignment.title)}&student=${encodeURIComponent(sub.studentName)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB]/20 rounded-lg text-xs font-bold transition-colors"
                      >
                        <ExternalLink size={12} />
                        <span>View PDF ({sub.filename})</span>
                      </a>

                      {sub.status === "Graded" ? (
                        <Badge variant="success">{sub.grade}</Badge>
                      ) : (
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => setSelectedSub(sub.id)}
                          className="gap-1 text-xs"
                        >
                          <Sparkles size={12} />
                          <span>Grade File</span>
                        </Button>
                      )}
                    </div>
                  </div>

                  {selectedSub === sub.id && (
                    <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#2563EB]/30 space-y-3 mt-2 animate-in fade-in">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-bold text-[#0F172A] block mb-1">Grade / Marks *</label>
                          <input
                            type="text"
                            value={gradeText}
                            onChange={(e) => setGradeText(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs font-bold text-[#0F172A]"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-[#0F172A] block mb-1">Feedback Remarks</label>
                          <input
                            type="text"
                            value={feedbackText}
                            onChange={(e) => setFeedbackText(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs font-semibold text-[#0F172A]"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => setSelectedSub(null)} className="text-xs">
                          Cancel
                        </Button>
                        <Button variant="success" size="sm" onClick={() => handleSaveGrade(sub.id)} className="text-xs gap-1">
                          <CheckCircle2 size={12} />
                          <span>Save Grade</span>
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex justify-end">
          <Button variant="default" onClick={onClose}>
            Close Window
          </Button>
        </div>
      </div>
    </div>
  );
}
