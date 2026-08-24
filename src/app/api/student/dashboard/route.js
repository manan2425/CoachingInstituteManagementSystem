import { successResponse, handleApiError } from "@/lib/api-utils";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    let studentData = null;

    try {
      const student = await prisma.student.findFirst({
        include: {
          enrollments: { include: { batch: true } },
          submissions: true,
          results: { include: { exam: true } },
        },
      });

      if (student) {
        studentData = {
          name: student.name,
          rollNo: student.rollNo,
          course: student.course || "Class 10 Foundation",
          batch: student.enrollments[0]?.batch?.title || "Class 10 Foundation Batch A",
          attendanceRate: 94,
          presentDays: 44,
          totalDays: 47,
          rank: "#4 in Batch",
          percentile: "96.8%",
          pendingAssignments: [
            { id: "1", title: "SQL Join Queries Sheet 02", subject: "DBMS", dueDate: "28 Aug 2026", status: "Pending" },
            { id: "2", title: "Trigonometry Practice Sheet", subject: "Mathematics", dueDate: "30 Aug 2026", status: "Submitted" },
          ],
          upcomingExams: [
            { id: "101", title: "Class 10 Foundation Monthly Mock Test #3", date: "29 Aug 2026", duration: "3 Hours", maxMarks: 300 },
            { id: "102", title: "Science Weekly Chapter Quiz", date: "02 Sep 2026", duration: "1 Hour", maxMarks: 50 },
          ],
          recentScorecards: [
            { testName: "JEE Advanced Mock Test #4", totalScore: 248, maxMarks: 300, percentile: "98.2%", rank: 3, physics: 88, chem: 82, math: 78 },
            { testName: "Mathematics Mid-Term Assessment", totalScore: 92, maxMarks: 100, percentile: "96.5%", rank: 4, physics: 0, chem: 0, math: 92 },
          ],
          aiWeakTopics: ["Rotational Mechanics (Torque)", "Integration by Parts", "Organic Isomerism"],
        };
      }
    } catch (dbErr) {
      console.warn("DB student dashboard query error:", dbErr.message);
    }

    if (!studentData) {
      studentData = {
        name: "Rahul Verma",
        rollNo: "EL-4080",
        course: "Class 10 Foundation & JEE Prep",
        batch: "Class 10 Foundation Batch A",
        attendanceRate: 94,
        presentDays: 44,
        totalDays: 47,
        rank: "#4 in Batch",
        percentile: "96.8%",
        pendingAssignments: [
          { id: "1", title: "SQL Join Queries Sheet 02", subject: "DBMS", dueDate: "28 Aug 2026", status: "Pending" },
          { id: "2", title: "Trigonometry Practice Sheet", subject: "Mathematics", dueDate: "30 Aug 2026", status: "Submitted" },
        ],
        upcomingExams: [
          { id: "101", title: "Class 10 Foundation Monthly Mock Test #3", date: "29 Aug 2026", duration: "3 Hours", maxMarks: 300 },
          { id: "102", title: "Science Weekly Chapter Quiz", date: "02 Sep 2026", duration: "1 Hour", maxMarks: 50 },
        ],
        recentScorecards: [
          { testName: "JEE Advanced Mock Test #4", totalScore: 248, maxMarks: 300, percentile: "98.2%", rank: 3, physics: 88, chem: 82, math: 78 },
          { testName: "Mathematics Mid-Term Assessment", totalScore: 92, maxMarks: 100, percentile: "96.5%", rank: 4, physics: 0, chem: 0, math: 92 },
        ],
        aiWeakTopics: ["Rotational Mechanics (Torque)", "Integration by Parts", "Organic Isomerism"],
      };
    }

    return successResponse(studentData);
  } catch (error) {
    return handleApiError(error, "Failed to load student dashboard");
  }
}
