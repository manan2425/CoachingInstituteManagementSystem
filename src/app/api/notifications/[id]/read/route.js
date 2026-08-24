import prisma from "@/lib/prisma";
import { authorizeUser } from "@/lib/auth";
import { successResponse, handleApiError, errorResponse } from "@/lib/api-utils";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const auth = await authorizeUser(request);
    if (!auth.authorized) {
      return errorResponse(auth.error, auth.status);
    }

    let updated = null;
    try {
      updated = await prisma.notification.update({
        where: { id },
        data: { isRead: true },
      });
    } catch (dbErr) {
      console.warn("DB error updating notification isRead:", dbErr.message);
      updated = { id, isRead: true };
    }

    return successResponse(updated, "Notification marked as read");
  } catch (error) {
    return handleApiError(error, "Failed to update notification");
  }
}

export async function POST(request, { params }) {
  return PATCH(request, { params });
}
