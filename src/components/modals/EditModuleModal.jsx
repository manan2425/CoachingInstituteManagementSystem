"use client";

import { useState, useEffect } from "react";
import { Layers, X, Save, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function EditModuleModal({ isOpen, onClose, moduleData, onSave }) {
  const [title, setTitle] = useState("");
  const [lessonsCount, setLessonsCount] = useState(15);
  const [duration, setDuration] = useState("30 Hours");
  const [status, setStatus] = useState("In Progress");

  useEffect(() => {
    if (moduleData) {
      setTitle(moduleData.title || "");
      setLessonsCount(moduleData.lessonsCount || 15);
      setDuration(moduleData.duration || "30 Hours");
      setStatus(moduleData.status || "In Progress");
    }
  }, [moduleData]);

  if (!isOpen || !moduleData) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) {
      onSave({
        ...moduleData,
        title,
        lessonsCount: Number(lessonsCount),
        duration,
        status,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#E2E8F0] animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#7C3AED] text-white">
              <Layers size={16} />
            </div>
            <div>
              <h3 className="font-extrabold text-[#0F172A] text-sm">Edit Course Module</h3>
              <p className="text-[11px] text-[#64748B]">Update syllabus breakdown & status</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#64748B] hover:bg-[#E2E8F0] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs font-bold text-[#0F172A] block mb-1">Module Title *</label>
            <Input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="font-bold text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#0F172A] block mb-1">Structured Lessons</label>
              <Input
                type="number"
                min="1"
                required
                value={lessonsCount}
                onChange={(e) => setLessonsCount(e.target.value)}
                className="font-bold text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#0F172A] block mb-1">Duration (Hours)</label>
              <Input
                type="text"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="font-bold text-xs"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#0F172A] block mb-1">Module Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full h-10 px-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#2563EB] focus:outline-none"
            >
              <option value="Upcoming">Upcoming</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="default" size="sm" className="gap-1.5">
              <Save size={14} />
              <span>Save Changes</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
