"use client";

import { useState } from "react";
import { FileCheck, CheckCircle2, Calendar, Upload } from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AssignmentModal({ isOpen, onClose, onAddAssignment }) {
  const [title, setTitle] = useState("SQL Join Queries Sheet 02");
  const [subject, setSubject] = useState("DBMS & Database Systems");
  const [batch, setBatch] = useState("BscIT Batch 2024");
  const [instructor, setInstructor] = useState("Prof. S. R. Patil");
  const [dueDate, setDueDate] = useState("2026-08-18");
  const [maxMarks, setMaxMarks] = useState("50");
  const [instructions, setInstructions] = useState("Complete all 10 SQL queries and upload PDF or DOCX file before due date.");

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      if (onAddAssignment) {
        onAddAssignment({
          id: Date.now(),
          title,
          subject,
          batch,
          instructor,
          dueDate,
          maxMarks,
          instructions,
          status: "Active",
          submissionsCount: 0,
        });
      }
      setSubmitted(false);
      onClose();
    }, 700);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
              <FileCheck size={20} />
            </div>
            <div>
              <DialogTitle>Create & Dispatch Assignment</DialogTitle>
              <DialogDescription>
                Assign homework worksheets and practice tasks to student batches
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 my-2">
          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <div>
              <label className="text-xs font-semibold text-[#0F172A] block mb-1">Assignment Title *</label>
              <Input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Rotational Motion Advanced Worksheet #3"
                className="font-bold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Target Batch *</label>
                <select
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#0F172A] focus:outline-none"
                >
                  <option>BscIT Batch 2024</option>
                  <option>JEE Mastermind 2026</option>
                  <option>NEET Super 30</option>
                  <option>Class 10 Foundation</option>
                  <option>Class 12 Boards Rankers</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Subject *</label>
                <Input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Due Date *</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#2563EB]" />
                  <Input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="pl-8 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Max Score Marks</label>
                <Input
                  type="number"
                  value={maxMarks}
                  onChange={(e) => setMaxMarks(e.target.value)}
                  className="font-bold text-center"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#0F172A] block mb-1">Assigned Instructor</label>
              <Input
                type="text"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#0F172A] block mb-1">Worksheet Instructions</label>
              <textarea
                rows={3}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="default" disabled={submitted} className="gap-2">
              {submitted ? (
                <>
                  <CheckCircle2 size={16} className="animate-bounce" />
                  <span>Dispatching to Students...</span>
                </>
              ) : (
                <span>Publish Assignment</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
