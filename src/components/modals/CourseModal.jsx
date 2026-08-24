"use client";

import { useState } from "react";
import { 
  BookOpen, 
  X, 
  Plus, 
  CheckCircle2, 
  GraduationCap, 
  Clock, 
  Layers, 
  Loader2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CourseModal({ isOpen, onClose, onCourseCreated }) {
  const [title, setTitle] = useState("");
  const [batch, setBatch] = useState("JEE Mastermind 2026");
  const [leadInstructor, setLeadInstructor] = useState("Prof. H.C. Verma");
  const [totalHours, setTotalHours] = useState("180");
  const [totalLessons, setTotalLessons] = useState("60");
  const [description, setDescription] = useState("Comprehensive coaching curriculum with theory notes, DPPs, and chapter-wise mock test series.");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        title,
        batch,
        leadInstructor,
        totalHours: Number(totalHours) || 120,
        totalLessons: Number(totalLessons) || 50,
        completedLessons: 0,
        overallProgress: 0,
        description,
      };

      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const json = await res.json();
        setIsSuccess(true);
        if (onCourseCreated) {
          onCourseCreated(json.data || payload);
        }
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
          setTitle("");
        }, 1200);
      }
    } catch (err) {
      console.error("Create course error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E2E8F0] animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#2563EB] text-white">
              <BookOpen size={18} />
            </div>
            <div>
              <h3 className="font-extrabold text-[#0F172A] text-base">Create New Course Curriculum</h3>
              <p className="text-xs text-[#64748B]">Define coaching course syllabus, hours, and faculty</p>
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
        {isSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-[#10B981]/15 text-[#10B981] mx-auto flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <h4 className="font-extrabold text-base text-[#0F172A]">Course Created Successfully!</h4>
            <p className="text-xs text-[#64748B]">New course syllabus has been registered to the database.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label className="text-xs font-bold text-[#0F172A] block mb-1">Course Title *</label>
              <Input
                type="text"
                required
                placeholder="e.g. Advanced Physics & Mechanics Masterclass"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="font-bold text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Target Batch</label>
                <select
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
                >
                  <option>JEE Mastermind 2026</option>
                  <option>NEET Super 30</option>
                  <option>Class 10 Foundation</option>
                  <option>Class 12 Boards Rankers</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Lead Instructor *</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Prof. H.C. Verma"
                  value={leadInstructor}
                  onChange={(e) => setLeadInstructor(e.target.value)}
                  className="font-semibold text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Total Hours (Hrs)</label>
                <Input
                  type="number"
                  min="10"
                  max="500"
                  required
                  value={totalHours}
                  onChange={(e) => setTotalHours(e.target.value)}
                  className="font-bold text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Total Lessons Count</label>
                <Input
                  type="number"
                  min="5"
                  max="200"
                  required
                  value={totalLessons}
                  onChange={(e) => setTotalLessons(e.target.value)}
                  className="font-bold text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#0F172A] block mb-1">Course Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-end gap-2.5">
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="default" size="sm" disabled={loading} className="gap-1.5">
                {loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    <span>Create Course</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
