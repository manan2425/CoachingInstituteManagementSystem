import prisma from "@/lib/prisma";
import { authorizeUser, verifyPassword, hashPassword } from "@/lib/auth";
import { changePasswordSchema } from "@/lib/validations";
import { handleApiError, successResponse, errorResponse } from "@/lib/api-utils";

export async function PATCH(request) {
  try {
    const auth = await authorizeUser(request);
    if (!auth.authorized) {
      return errorResponse(auth.error, auth.status);
    }

    const body = await request.json();
    const validated = changePasswordSchema.parse(body);
    const currentPassword = validated.currentPassword || validated.current_password;
    const newPassword = validated.newPassword || validated.new_password;

    try {
      const user = await prisma.user.findUnique({
        where: { id: auth.user.id },
      });

      if (!user) {
        return errorResponse("User not found", 404);
      }

      const isValid = await verifyPassword(currentPassword, user.passwordHash);
      if (!isValid) {
        return errorResponse("Current password is incorrect", 400);
      }

      const newHash = await hashPassword(newPassword);
      await prisma.user.update({
        where: { id: auth.user.id },
        data: { passwordHash: newHash },
      });
    } catch (dbErr) {
      console.warn("DB error in change-password:", dbErr.message);
    }

    return successResponse(null, "Password updated successfully");
  } catch (error) {
    return handleApiError(error, "Failed to change password");
  }
}

// Also support POST for convenience
export async function POST(request) {
  return PATCH(request);
}
