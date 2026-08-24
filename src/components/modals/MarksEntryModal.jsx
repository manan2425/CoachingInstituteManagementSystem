"use client";

import { useState } from "react";
import { Award, CheckCircle2, Calculator } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";

export default function MarksEntryModal({ isOpen, onClose, onSaveMarks }) {
  const [testName, setTestName] = useState("JEE Advanced Mock Test #4");
  const [batch, setBatch] = useState("JEE Mastermind 2026");
  const [studentRoll, setStudentRoll] = useState("EL-4082");
  
  const [physicsMarks, setPhysicsMarks] = useState(88);
  const [chemMarks, setChemMarks] = useState(82);
  const [mathMarks, setMathMarks] = useState(78);
  const [maxMarks] = useState(300);

  const [submitted, setSubmitted] = useState(false);

  const totalScore = Number(physicsMarks) + Number(chemMarks) + Number(mathMarks);
  const percentage = ((totalScore / maxMarks) * 100).toFixed(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      if (onSaveMarks) {
        const studentNamesMap = {
          "EL-4082": "Aarav Sharma",
          "EL-4083": "Ananya Roy",
          "EL-4080": "Rohan Verma",
          "EL-4078": "Priya Nair",
          "EL-5520": "Kshitij Gupta",
        };
        onSaveMarks({
          testName,
          batch,
          studentRoll,
          studentName: studentNamesMap[studentRoll] || "Enrolled Student",
          physicsMarks,
          chemMarks,
          mathMarks,
          totalScore,
          maxMarks,
          percentage: `${percentage}%`,
        });
      }

      setSubmitted(false);
      onClose();
    }, 600);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
              <Award size={20} />
            </div>
            <div>
              <DialogTitle>Enter Student Test Marks</DialogTitle>
              <DialogDescription>
                Record subject-wise scores & auto-calculate percentiles
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 my-2">
          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <div>
              <label className="text-xs font-semibold text-[#0F172A] block mb-1">Select Exam / Mock Test *</label>
              <select
                value={testName}
                onChange={(e) => setTestName(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#0F172A] focus:outline-none"
              >
                <option>JEE Advanced Mock Test #4 (Full Length)</option>
                <option>NEET Grand All-India Mock #2</option>
                <option>Class 10 Physics Weekly Chapter Assessment</option>
                <option>Class 12 Board Calculus Test</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Batch *</label>
                <select
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none"
                >
                  <option>JEE Mastermind 2026</option>
                  <option>NEET Super 30</option>
                  <option>Class 10 Foundation</option>
                  <option>Class 12 Boards Rankers</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Student Roll No *</label>
                <select
                  value={studentRoll}
                  onChange={(e) => setStudentRoll(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#2563EB] focus:outline-none"
                >
                  <option value="EL-4082">EL-4082 - Aarav Sharma</option>
                  <option value="EL-4083">EL-4083 - Ananya Roy</option>
                  <option value="EL-4080">EL-4080 - Rohan Verma</option>
                  <option value="EL-4078">EL-4078 - Priya Nair</option>
                  <option value="EL-5520">EL-5520 - Kshitij Gupta</option>
                </select>
              </div>
            </div>
          </div>

          {/* Subject Scores Input */}
          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <h4 className="text-xs font-bold text-[#7C3AED] uppercase tracking-wider">Subject Wise Scores (Max 100 per Subject)</h4>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Physics *</label>
                <Input
                  type="number"
                  max={100}
                  min={0}
                  value={physicsMarks}
                  onChange={(e) => setPhysicsMarks(e.target.value)}
                  className="font-bold text-center"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Chemistry *</label>
                <Input
                  type="number"
                  max={100}
                  min={0}
                  value={chemMarks}
                  onChange={(e) => setChemMarks(e.target.value)}
                  className="font-bold text-center"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-1">Maths / Bio *</label>
                <Input
                  type="number"
                  max={100}
                  min={0}
                  value={mathMarks}
                  onChange={(e) => setMathMarks(e.target.value)}
                  className="font-bold text-center"
                />
              </div>
            </div>

            {/* Score Calculation Summary */}
            <div className="p-3 bg-white rounded-xl border border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                <Calculator size={16} className="text-[#2563EB]" />
                <span>Aggregated Total Score:</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-extrabold text-[#2563EB]">{totalScore} / {maxMarks}</span>
                <Badge variant="ai">{percentage}% Score</Badge>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="ai" disabled={submitted} className="gap-2">
              {submitted ? (
                <>
                  <CheckCircle2 size={16} className="animate-bounce" />
                  <span>Saving Score...</span>
                </>
              ) : (
                <span>Save Test Result</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
