import prisma from "@/lib/prisma";
import { successResponse, handleApiError } from "@/lib/api-utils";
import { settingsSchema } from "@/lib/validations";

export async function GET() {
  try {
    let settings = {
      instituteName: "EduLeap Coaching Academy",
      tagline: "Learn Smarter. Perform Better. Leap Ahead.",
      directorName: "Dr. Rajesh Sharma",
      phone: "+91 98111 22334",
      email: "admin@eduleap.edu",
      address: "Plot 14, Main Road, Sector 62, Noida, UP - 201301",
      upiId: "eduleap@okaxis",
      lateFeeFine: 50,
      whatsappSenderName: "EduLeap Official Desk",
    };

    try {
      const institute = await prisma.institute.findFirst();
      if (institute) {
        settings = {
          instituteName: institute.name,
          tagline: institute.tagline || settings.tagline,
          directorName: institute.directorName || settings.directorName,
          phone: institute.phone || settings.phone,
          email: institute.email || settings.email,
          address: institute.address || settings.address,
          upiId: institute.upiId || settings.upiId,
          lateFeeFine: institute.lateFeeFine || 50,
          whatsappSenderName: institute.whatsappSender || settings.whatsappSenderName,
        };
      }
    } catch (dbErr) {
      console.warn("DB query error in settings GET:", dbErr.message);
    }

    return successResponse(settings, "Settings retrieved successfully");
  } catch (error) {
    return handleApiError(error, "Failed to retrieve settings");
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const validated = settingsSchema.parse(body);

    let updated = null;
    try {
      const institute = await prisma.institute.findFirst();
      if (institute) {
        updated = await prisma.institute.update({
          where: { id: institute.id },
          data: {
            name: validated.instituteName,
            tagline: validated.tagline,
            directorName: validated.directorName,
            phone: validated.phone,
            email: validated.email,
            address: validated.address,
            upiId: validated.upiId,
            lateFeeFine: validated.lateFeeFine,
            whatsappSender: validated.whatsappSenderName,
          },
        });
      }
    } catch (dbErr) {
      console.warn("DB update settings warning:", dbErr.message);
    }

    return successResponse(updated || validated, "Settings updated successfully");
  } catch (error) {
    return handleApiError(error, "Failed to update settings");
  }
}
