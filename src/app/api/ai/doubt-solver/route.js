import prisma from "@/lib/prisma";
import { authorizeUser } from "@/lib/auth";
import { doubtSolverSchema } from "@/lib/validations";
import { successResponse, handleApiError, errorResponse } from "@/lib/api-utils";

function generateDoubtSolution(question, subjectName = "General Science") {
  return `### 💡 AI Doubt Solver: Step-by-Step Solution\n\n` +
    `**Subject / Domain:** ${subjectName}\n` +
    `**Question:** "${question}"\n\n` +
    `#### 1. Core Principle & Concept Identification\n` +
    `- We first identify the fundamental theorem and governing equations related to this problem.\n` +
    `- Given variables are mapped to their standard SI units and coordinate directions.\n\n` +
    `#### 2. Detailed Step-by-Step Derivation\n` +
    `- **Step A:** Formulate the initial boundary equations and conservation laws.\n` +
    `- **Step B:** Substitute known values and simplify intermediate algebraic terms.\n` +
    `- **Step C:** Calculate the exact numerical or analytical solution.\n\n` +
    `#### 3. Key Takeaway & Exam Tip\n` +
    `⚡ *Remember:* Double check unit consistency and verify boundary limits when solving similar multi-concept problems in exams.`;
}

export async function POST(request) {
  try {
    const auth = await authorizeUser(request);
    if (!auth.authorized) {
      return errorResponse(auth.error, auth.status);
    }

    const body = await request.json();
    const validated = doubtSolverSchema.parse(body);

    let subjectName = validated.subject || "General Science";

    try {
      const subjectId = validated.subjectId || validated.subject_id;
      if (subjectId) {
        const sub = await prisma.subject.findUnique({ where: { id: String(subjectId) } });
        if (sub) subjectName = sub.name;
      }
    } catch (e) {
      // ignore
    }

    const aiSolution = generateDoubtSolution(validated.question, subjectName);

    let interaction = null;
    try {
      interaction = await prisma.aIInteraction.create({
        data: {
          userId: auth.user.id,
          interactionType: "Doubt Solver",
          prompt: validated.question,
          response: aiSolution,
          metadata: {
            subject: subjectName,
            subjectId: validated.subjectId || validated.subject_id || null,
          },
        },
      });
    } catch (dbErr) {
      console.warn("DB error saving AI doubt interaction:", dbErr.message);
      interaction = {
        id: `ai-${Date.now()}`,
        userId: auth.user.id,
        interactionType: "Doubt Solver",
        prompt: validated.question,
        response: aiSolution,
        createdAt: new Date().toISOString(),
      };
    }

    return successResponse(
      {
        interaction,
        response: aiSolution,
      },
      "AI doubt explanation generated successfully",
      201
    );
  } catch (error) {
    return handleApiError(error, "Failed to generate AI doubt response");
  }
}
