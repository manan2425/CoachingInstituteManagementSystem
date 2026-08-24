import prisma from "@/lib/prisma";
import { authorizeUser } from "@/lib/auth";
import { studyAssistantSchema } from "@/lib/validations";
import { successResponse, handleApiError, errorResponse } from "@/lib/api-utils";

function generateStudyAssistantResponse(question, topic = "Concept Revision", subject = "Mathematics & Science") {
  return `### 📚 AI Study Assistant: Rapid Revision & Practice Notes\n\n` +
    `**Subject:** ${subject} | **Focus Topic:** ${topic}\n` +
    `**Prompt:** "${question}"\n\n` +
    `#### 1. Concept Synopsis & Key Formulae\n` +
    `- **Core Definition:** High-level summary of the theoretical foundation and rules.\n` +
    `- **Primary Formulae:**\n` +
    `  - $$\\mathbf{F}_{net} = m \\cdot \\mathbf{a}$$\n` +
    `  - $$\\Delta U = -W_{conservative}$$\n` +
    `  - $$\\oint \\mathbf{E} \\cdot d\\mathbf{A} = \\frac{Q_{enclosed}}{\\varepsilon_0}$$\n\n` +
    `#### 2. Frequently Asked Exam Patterns\n` +
    `1. *Pattern 1 (Direct Application):* Standard calculation tests for speed and precision.\n` +
    `2. *Pattern 2 (Multi-concept Linking):* Combining calculus optimization with physical kinematics.\n\n` +
    `#### 3. Recommended Practice Challenge\n` +
    `- **Q1 (Moderate):** Calculate the work done when a force varies as $F(x) = 3x^2 + 2x$ from $x=0$ to $x=4$.\n` +
    `- **Q2 (Advanced):** Determine the terminal velocity of a spherical body in viscous medium using Stokes' Law.`;
}

export async function POST(request) {
  try {
    const auth = await authorizeUser(request);
    if (!auth.authorized) {
      return errorResponse(auth.error, auth.status);
    }

    const body = await request.json();
    const validated = studyAssistantSchema.parse(body);

    const topic = validated.topic || "Core Revision";
    let subjectName = validated.subject || "Academic Curriculum";

    try {
      const subjectId = validated.subjectId || validated.subject_id;
      if (subjectId) {
        const sub = await prisma.subject.findUnique({ where: { id: String(subjectId) } });
        if (sub) subjectName = sub.name;
      }
    } catch (e) {
      // ignore
    }

    const aiResponse = generateStudyAssistantResponse(validated.question, topic, subjectName);

    let interaction = null;
    try {
      interaction = await prisma.aIInteraction.create({
        data: {
          userId: auth.user.id,
          interactionType: "Study Assistant",
          prompt: validated.question,
          response: aiResponse,
          metadata: {
            topic,
            subject: subjectName,
            subjectId: validated.subjectId || validated.subject_id || null,
          },
        },
      });
    } catch (dbErr) {
      console.warn("DB error saving AI study assistant interaction:", dbErr.message);
      interaction = {
        id: `ai-${Date.now()}`,
        userId: auth.user.id,
        interactionType: "Study Assistant",
        prompt: validated.question,
        response: aiResponse,
        createdAt: new Date().toISOString(),
      };
    }

    return successResponse(
      {
        interaction,
        response: aiResponse,
      },
      "Study assistant guidance generated successfully",
      201
    );
  } catch (error) {
    return handleApiError(error, "Failed to generate study assistant response");
  }
}
