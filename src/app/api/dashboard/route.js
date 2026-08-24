import prisma from "@/lib/prisma";
import { successResponse, handleApiError } from "@/lib/api-utils";

export async function GET() {
  try {
    let totalStudents = 1248;
    let monthlyRevenue = "₹18.4 Lakhs";
    let avgAttendance = "93.8%";
    let aiAcademicIndex = "88.5 / 100";
    let recentAdmissions = [];
    let feeDues = [];

    try {
      const studentCount = await prisma.student.count();
      if (studentCount > 0) {
        totalStudents = studentCount;
      }

      const students = await prisma.student.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          enrollments: { include: { batch: { include: { course: true } } } },
          invoices: true,
        },
      });

      if (students.length > 0) {
        recentAdmissions = students.map((s) => {
          const batch = s.enrollments?.[0]?.batch?.title || "JEE Mastermind";
          const course = s.enrollments?.[0]?.batch?.course?.title || "IIT-JEE Advanced";
          const inv = s.invoices?.[0];
          return {
            id: s.id,
            name: s.name,
            rollNo: s.rollNo,
            course,
            batch,
            feeStatus: s.feeStatus || "Paid",
            amount: inv ? `₹${inv.totalFee.toLocaleString()}` : "₹65,000",
          };
        });
      }

      const pendingInvoices = await prisma.invoice.findMany({
        where: { status: { in: ["Overdue", "Partial", "Pending"] } },
        take: 5,
        include: {
          student: {
            include: {
              enrollments: { include: { batch: true } },
            },
          },
        },
      });

      if (pendingInvoices.length > 0) {
        feeDues = pendingInvoices.map((inv) => ({
          id: inv.id,
          name: inv.student.name,
          rollNo: inv.student.rollNo,
          batch: inv.student.enrollments?.[0]?.batch?.title || "NEET Super 30",
          dueAmount: `₹${inv.pendingAmount.toLocaleString()}`,
          dueDate: new Date(inv.dueDate).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
        }));
      }
    } catch (dbErr) {
      console.warn("DB query error in dashboard, using fallback demo data:", dbErr.message);
    }

    // Default fallback mock data if DB is empty
    if (recentAdmissions.length === 0) {
      recentAdmissions = [
        { id: 1, name: "Aarav Sharma", rollNo: "EL-4082", course: "IIT-JEE Advanced", batch: "JEE Mastermind", feeStatus: "Paid", amount: "₹65,000" },
        { id: 2, name: "Ananya Roy", rollNo: "EL-4083", course: "NEET Medical Achievers", batch: "NEET Super 30", feeStatus: "Partial", amount: "₹40,000" },
        { id: 3, name: "Rohan Verma", rollNo: "EL-4080", course: "Class 10 Foundation", batch: "Foundation B", feeStatus: "Paid", amount: "₹35,000" },
        { id: 4, name: "Priya Nair", rollNo: "EL-4078", course: "Class 12 Physics", batch: "Boards Rankers", feeStatus: "Overdue", amount: "₹15,000" },
      ];
    }

    if (feeDues.length === 0) {
      feeDues = [
        { id: 101, name: "Vikram Malhotra", rollNo: "EL-3990", batch: "NEET Super 30", dueAmount: "₹20,000", dueDate: "12 Aug 2026" },
        { id: 102, name: "Sneha Patel", rollNo: "EL-3882", batch: "JEE Mastermind", dueAmount: "₹18,500", dueDate: "15 Aug 2026" },
        { id: 103, name: "Kabir Das", rollNo: "EL-3712", batch: "Class 10 Foundation", dueAmount: "₹12,000", dueDate: "16 Aug 2026" },
      ];
    }

    const revenueChart = [
      { month: "Mar", revenue: 12.4, admissions: 65 },
      { month: "Apr", revenue: 14.8, admissions: 82 },
      { month: "May", revenue: 16.2, admissions: 95 },
      { month: "Jun", revenue: 15.0, admissions: 78 },
      { month: "Jul", revenue: 19.5, admissions: 110 },
      { month: "Aug", revenue: 18.4, admissions: 104 },
    ];

    return successResponse({
      kpis: {
        totalStudents,
        totalStudentsGrowth: "+12.4%",
        monthlyRevenue,
        revenueGrowth: "+8.1%",
        avgAttendance,
        attendanceGrowth: "+2.4%",
        aiAcademicIndex,
        aiIndexGrowth: "+5.0%",
        activeBatches: 18,
      },
      revenueChart,
      recentAdmissions,
      feeDues,
    });
  } catch (error) {
    return handleApiError(error, "Failed to load dashboard metrics");
  }
}
