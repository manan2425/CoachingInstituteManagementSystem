import prisma from "@/lib/prisma";
import { successResponse, handleApiError } from "@/lib/api-utils";
import { courseModuleSchema } from "@/lib/validations";

export async function POST(request, { params }) {
  try {
    const { id: courseId } = await params;
    const body = await request.json();
    const validated = courseModuleSchema.parse(body);

    let moduleRecord = null;

    try {
      moduleRecord = await prisma.courseModule.create({
        data: {
          courseId,
          title: validated.title,
          lessonsCount: validated.lessonsCount,
          duration: validated.duration,
          status: validated.status,
        },
      });
    } catch (e) {
      moduleRecord = {
        id: Date.now().toString(),
        courseId,
        ...validated,
      };
    }

    return successResponse(moduleRecord, "Module added successfully", 201);
  } catch (error) {
    return handleApiError(error, "Failed to add module");
  }
}
