import { getCurrentUser } from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/api-utils";
import prisma from "@/lib/prisma";

export async function GET(request) {
  try {
    const userSession = await getCurrentUser(request);
    if (!userSession) {
      return errorResponse("Unauthorized", 401);
    }

    let user = null;
    try {
      user = await prisma.user.findUnique({
        where: { id: userSession.id },
        include: {
          institute: true,
          student: {
            include: {
              enrollments: {
                where: { status: "Active" },
                include: { batch: { include: { course: true } } },
              },
            },
          },
          parent: {
            include: {
              students: {
                include: {
                  enrollments: {
                    where: { status: "Active" },
                    include: { batch: { include: { course: true } } },
                  },
                },
              },
            },
          },
          faculty: true,
        },
      });
    } catch (e) {
      console.warn("DB query error in /auth/me:", e.message);
    }

    const resolvedUser = user || {
      ...userSession,
      studentId: userSession.studentId || null,
      parentId: userSession.parentId || null,
    };

    return successResponse({
      user: resolvedUser,
    });
  } catch (error) {
    return errorResponse("Failed to fetch session", 500);
  }
}

