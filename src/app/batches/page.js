"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  BookOpen, 
  Clock, 
  MapPin, 
  GraduationCap, 
  Plus,
  Loader2
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import BatchModal from "@/components/modals/BatchModal";

export default function BatchesPage() {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);

  const fetchBatches = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/batches");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setBatches(json.data);
        }
      }
    } catch (err) {
      console.error("Failed to load batches:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBatches();
  }, [fetchBatches]);


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Batches & Course Management</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Overview of active coaching batches, assigned faculty, and classroom timetables ({batches.length} Active Batches)
          </p>
        </div>

        <Button onClick={() => setIsBatchModalOpen(true)} className="gap-2">
          <Plus size={16} />
          <span>Create New Batch</span>
        </Button>
      </div>

      {/* Batches Grid */}
      {loading && batches.length === 0 ? (
        <div className="p-12 flex flex-col items-center justify-center space-y-3">
          <Loader2 size={32} className="animate-spin text-[#2563EB]" />
          <p className="text-xs text-[#64748B] font-semibold">Loading batch capacities and schedules...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {batches.map((b) => {
            const filledPercentage = Math.round((b.enrolled / b.capacity) * 100);

            return (
              <Card key={b.id} className="space-y-4">
                <CardHeader className="flex flex-row items-start justify-between pb-2 border-b-0">
                  <div>
                    <Badge variant={b.badgeVariant || "default"} className="uppercase tracking-wider">
                      {b.stream}
                    </Badge>
                    <CardTitle className="text-lg mt-2">{b.title}</CardTitle>
                  </div>
                  <Badge
                    variant={
                      b.status === "FULL"
                        ? "destructive"
                        : b.status === "Near Capacity"
                        ? "warning"
                        : "success"
                    }
                  >
                    {b.status}
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-3 pt-0">
                  <div className="space-y-2 text-xs text-[#64748B]">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={16} className="text-[#2563EB]" />
                      <span>Assigned Faculty: <strong className="text-[#0F172A]">{b.faculty}</strong></span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-[#4F46E5]" />
                      <span>Schedule: <strong className="text-[#0F172A]">{b.time}</strong></span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-[#7C3AED]" />
                      <span>Venue: <strong className="text-[#0F172A]">{b.room}</strong></span>
                    </div>
                  </div>

                  {/* Enrollment Progress Gauge */}
                  <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-[#64748B]">Enrollment Capacity</span>
                      <span className="text-[#0F172A]">
                        {b.enrolled} / {b.capacity} Seats ({filledPercentage}%)
                      </span>
                    </div>

                    <Progress value={filledPercentage} colorClass={b.colorClass} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <BatchModal
        isOpen={isBatchModalOpen}
        onClose={() => setIsBatchModalOpen(false)}
        onBatchCreated={() => fetchBatches()}
      />
    </div>
  );
}

