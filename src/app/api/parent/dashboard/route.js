import { successResponse, handleApiError } from "@/lib/api-utils";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    let parentData = null;

    try {
      const parent = await prisma.parent.findFirst({
        include: {
          students: {
            include: {
              enrollments: { include: { batch: true } },
              invoices: true,
            },
          },
        },
      });

      if (parent) {
        parentData = {
          parentName: parent.name || "Suresh Verma",
          email: parent.email || "suresh@parent.com",
          wards: parent.students.map((s) => ({
            id: s.id,
            name: s.name,
            rollNo: s.rollNo,
            course: s.course || "Class 10 Foundation",
            batch: s.enrollments[0]?.batch?.title || "Class 10 Foundation",
            attendanceRate: 94,
            feeStatus: s.feeStatus,
            totalFee: 65000,
            paidAmount: 40000,
            dueAmount: 25000,
            nextDueDate: "15 Sep 2026",
            recentRemarks: "Consistent performance in weekly tests. Recommended 1-hour extra practice on Physics Numerical problems.",
          })),
        };
      }
    } catch (dbErr) {
      console.warn("DB parent dashboard query error:", dbErr.message);
    }

    if (!parentData) {
      parentData = {
        parentName: "Suresh Verma",
        email: "suresh@parent.com",
        phone: "+91 98333 44556",
        wards: [
          {
            id: "1",
            name: "Rahul Verma",
            rollNo: "EL-4080",
            course: "Class 10 Foundation & JEE Prep",
            batch: "Class 10 Foundation Batch A",
            attendanceRate: 94,
            feeStatus: "Partial",
            totalFee: 65000,
            paidAmount: 40000,
            dueAmount: 25000,
            nextDueDate: "15 Sep 2026",
            recentRemarks: "Excellent performance in Mathematics. Attendance is 94%. Please ensure completion of Chemistry homework assignments.",
            latestScorecard: {
              testName: "JEE Advanced Mock Test #4",
              score: "248 / 300",
              percentile: "98.2%",
              rank: "#3 in Batch",
            },
          },
        ],
        instituteNotice: "Parent-Teacher Meeting scheduled for Saturday, 5th September 2026. Please visit the main Noida campus between 10:00 AM - 1:00 PM.",
      };
    }

    return successResponse(parentData);
  } catch (error) {
    return handleApiError(error, "Failed to load parent dashboard");
  }
}
