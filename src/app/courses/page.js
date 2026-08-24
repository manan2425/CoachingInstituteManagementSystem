"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  BookOpen, 
  Plus, 
  CheckCircle2, 
  Clock, 
  FolderKanban, 
  Layers, 
  GraduationCap, 
  Sparkles, 
  ChevronDown, 
  ChevronRight,
  Loader2 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import CourseModal from "@/components/modals/CourseModal";
import EditModuleModal from "@/components/modals/EditModuleModal";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [newModuleName, setNewModuleName] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedModuleForEdit, setSelectedModuleForEdit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/courses");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setCourses(json.data);
          if (json.data.length > 0 && !selectedCourseId) {
            setSelectedCourseId(json.data[0].id);
          }
        }
      }
    } catch (err) {
      console.error("Failed to load courses:", err);
    } finally {
      setLoading(false);
    }
  }, [selectedCourseId]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleAddModule = async (courseId) => {
    if (!newModuleName) return;
    const titleText = newModuleName.startsWith("Module") ? newModuleName : `Module ${newModuleName}`;
    const newModObj = {
      id: `mod-${courseId}-${newModuleName.replace(/\s+/g, "")}`,
      title: titleText,
      lessonsCount: 15,
      duration: "30 Hours",
      status: "Upcoming",
    };


    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, modules: [...(c.modules || []), newModObj] } : c))
    );
    setNewModuleName("");

    try {
      await fetch(`/api/courses/${courseId}/modules`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newModObj),
      });
      fetchCourses();
    } catch (err) {
      console.error("Add module error:", err);
    }
  };

  const handleSaveModuleEdit = (updatedMod) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === updatedMod.courseId) {
          return {
            ...c,
            modules: c.modules.map((m) => (m.id === updatedMod.id ? updatedMod : m)),
          };
        }
        return c;
      })
    );
    setSelectedModuleForEdit(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Course & Syllabus Module Manager</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Configure coaching course structures, syllabus modules, lesson counts, and assigned faculty
          </p>
        </div>

        <Button onClick={() => setIsCourseModalOpen(true)} className="gap-2">
          <Plus size={16} />
          <span>Create New Course</span>
        </Button>
      </div>

      {/* Course List & Syllabus Expansion Grid */}
      {loading && courses.length === 0 ? (
        <div className="p-12 flex flex-col items-center justify-center space-y-3">
          <Loader2 size={32} className="animate-spin text-[#2563EB]" />
          <p className="text-xs text-[#64748B] font-semibold">Loading courses and curriculum breakdown...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {courses.map((c) => (
            <Card key={c.id} className="overflow-hidden">
              <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">{c.batch}</Badge>
                    <span className="text-xs text-[#64748B] font-medium">• {c.totalHours} Total Hours</span>
                  </div>
                  <CardTitle className="text-lg mt-1">{c.title}</CardTitle>
                  <CardDescription className="text-xs mt-0.5 flex items-center gap-1.5 text-[#0F172A]">
                    <GraduationCap size={14} className="text-[#2563EB]" />
                    <span>Lead Instructor: <strong>{c.leadInstructor}</strong></span>
                  </CardDescription>
                </div>

                {/* Progress Summary Gauge */}
                <div className="w-full md:w-64 space-y-1.5 bg-white p-3 rounded-xl border border-[#E2E8F0]">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#64748B]">Syllabus Completed</span>
                    <span className="text-[#2563EB]">{c.overallProgress}% ({c.completedLessons}/{c.totalLessons} Lessons)</span>
                  </div>
                  <Progress value={c.overallProgress} colorClass="bg-[#2563EB]" />
                </div>
              </CardHeader>

              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                    <Layers size={14} className="text-[#7C3AED]" />
                    Syllabus Breakdown Modules ({c.modules?.length || 0} Modules)
                  </h4>
                </div>

                <div className="space-y-3">
                  {c.modules?.map((m) => (
                    <div
                      key={m.id}
                      className="p-3.5 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-[#2563EB]/40 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            m.status === "Completed"
                              ? "success"
                              : m.status === "In Progress"
                              ? "ai"
                              : "outline"
                          }
                        >
                          {m.status}
                        </Badge>
                        <div>
                          <h5 className="font-bold text-xs text-[#0F172A]">{m.title}</h5>
                          <p className="text-[11px] text-[#64748B] mt-0.5">
                            {m.lessonsCount} Structured Lessons • Duration: {m.duration}
                          </p>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedModuleForEdit({ ...m, courseId: c.id })}
                        className="text-xs gap-1"
                      >
                        <span>Edit Module</span>
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Add Module Bar */}
                <div className="pt-2 flex items-center gap-3">
                  <Input
                    type="text"
                    placeholder="Enter new syllabus module title..."
                    value={selectedCourseId === c.id ? newModuleName : ""}
                    onChange={(e) => {
                      setSelectedCourseId(c.id);
                      setNewModuleName(e.target.value);
                    }}
                    className="bg-[#F8FAFC] font-semibold text-xs"
                  />
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleAddModule(c.id)}
                    className="shrink-0 gap-1.5"
                  >
                    <Plus size={14} />
                    <span>Add Module</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <CourseModal
        isOpen={isCourseModalOpen}
        onClose={() => setIsCourseModalOpen(false)}
        onCourseCreated={() => fetchCourses()}
      />

      <EditModuleModal
        isOpen={!!selectedModuleForEdit}
        onClose={() => setSelectedModuleForEdit(null)}
        moduleData={selectedModuleForEdit}
        onSave={handleSaveModuleEdit}
      />
    </div>
  );
}


