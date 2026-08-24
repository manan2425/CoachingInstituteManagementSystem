import { successResponse, handleApiError } from "@/lib/api-utils";

export async function POST(request) {
  try {
    const body = await request.json();
    const { tool = "parentMessage", studentName = "Aarav Sharma", batchName = "JEE Mastermind 2026", absentSubject = "Organic Chemistry" } = body;

    let generatedText = "";

    if (tool === "parentMessage") {
      generatedText = `Dear Parents of ${studentName},\n\nThis is an automated notification from EduLeap Coaching Academy. ${studentName} was absent from today's lecture on "${absentSubject}" for the ${batchName} batch (${new Date().toLocaleDateString()}).\n\nConsistent attendance is crucial for JEE/NEET rank building. Backup lecture notes and recorded session links have been dispatched to the student portal.\n\nWarm regards,\nEduLeap Academic Desk`;
    } else if (tool === "feeReminder") {
      generatedText = `Respected Parent of ${studentName},\n\nGreetings from EduLeap Coaching Academy. This is a gentle reminder regarding the pending 2nd installment for the ${batchName} program.\n\nKindly complete the fee payment by 15th August to ensure uninterrupted study material access and mock test evaluation.\n\nPay online seamlessly via UPI / NetBanking at: https://eduleap.edu/pay\n\nThank you,\nEduLeap Accounts Team`;
    } else if (tool === "performanceInsight") {
      generatedText = `AI Performance Prediction & Diagnostic Analysis for ${studentName} (${batchName}):\n\n- Latest Physics Mock Score: 92/100 (Top 5% in Batch)\n- Organic Chemistry Score: 78/100 (Needs revision on Reaction Mechanisms & IUPAC)\n- Mathematics Percentile: 98.4%\n- Projected All India Rank (AIR): 1,200 - 1,800\n- Recommended Action: Attend Friday doubt clearing session with Prof. H.C. Verma and complete DPP #14 on Rotational Dynamics.`;
    }

    return successResponse({ draft: generatedText, tool, studentName, batchName });
  } catch (error) {
    return handleApiError(error, "Failed to generate AI draft");
  }
}
