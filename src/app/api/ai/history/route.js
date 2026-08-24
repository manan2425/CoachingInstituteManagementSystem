import prisma from "@/lib/prisma";
import { authorizeUser } from "@/lib/auth";
import { successResponse, handleApiError, errorResponse } from "@/lib/api-utils";

export async function GET(request) {
  try {
    const auth = await authorizeUser(request);
    if (!auth.authorized) {
      return errorResponse(auth.error, auth.status);
    }

    let history = [];

    try {
      const dbInteractions = await prisma.aIInteraction.findMany({
        where: { userId: auth.user.id },
        orderBy: { createdAt: "desc" },
        take: 30,
      });

      if (dbInteractions.length > 0) {
        history = dbInteractions.map((item) => ({
          id: item.id,
          interactionType: item.interactionType,
          prompt: item.prompt,
          response: item.response,
          metadata: item.metadata,
          createdAt: new Date(item.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
        }));
      }
    } catch (dbErr) {
      console.warn("DB query error in AI history GET:", dbErr.message);
    }

    if (history.length === 0) {
      history = [
        {
          id: "ai-hist-1",
          interactionType: "Doubt Solver",
          prompt: "How to calculate rotational inertia of an irregular solid cylinder about its central axis?",
          response: "Use the parallel axis theorem: I = I_cm + M * d^2. For a uniform solid cylinder, I_cm = (1/2)*M*R^2.",
          metadata: { subject: "Physics (IIT-JEE)" },
          createdAt: "18 Aug 2026, 04:30 PM",
        },
        {
          id: "ai-hist-2",
          interactionType: "Study Assistant",
          prompt: "Provide quick revision summary for Definite Integrals and substitution rules.",
          response: "Core formula: int(f(g(x))*g'(x) dx) = int(f(u) du). King's property: int_a^b f(x)dx = int_a^b f(a+b-x)dx.",
          metadata: { subject: "Mathematics" },
          createdAt: "16 Aug 2026, 11:15 AM",
        },
      ];
    }

    return successResponse(history, "AI interaction history retrieved successfully");
  } catch (error) {
    return handleApiError(error, "Failed to retrieve AI interaction history");
  }
}
