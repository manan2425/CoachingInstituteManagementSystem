import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyPassword, signToken } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";
import { handleApiError, successResponse, errorResponse } from "@/lib/api-utils";

export async function POST(request) {
  try {
    const body = await request.json();
    const validated = loginSchema.parse(body);

    let user = null;
    try {
      user = await prisma.user.findUnique({
        where: { email: validated.email },
        include: {
          institute: true,
          student: true,
          parent: { include: { students: true } },
          faculty: true,
        },
      });
    } catch (dbErr) {
      console.warn("DB not connected, using fallback validation:", dbErr.message);
    }

    // If user not in DB or DB offline, support default mock accounts
    if (!user) {
      if (validated.email === "admin@eduleap.edu" && validated.password === "admin123") {
        user = {
          id: "demo-admin-id",
          name: "Dr. Rajesh Sharma",
          email: "admin@eduleap.edu",
          role: "INSTITUTE_ADMIN",
          instituteId: "demo-inst-id",
          institute: {
            id: "demo-inst-id",
            name: "EduLeap Coaching Academy",
            code: "EDUL-001",
          },
        };
      } else if (validated.email === "rahul@student.com" && (validated.password === "Password123!" || validated.password === "student123")) {
        user = {
          id: "demo-student-user-id",
          name: "Rahul Verma",
          email: "rahul@student.com",
          role: "STUDENT",
          studentId: "1",
          student: { id: "1", name: "Rahul Verma", rollNo: "EL-4080" },
          instituteId: "demo-inst-id",
          institute: { id: "demo-inst-id", name: "EduLeap Coaching Academy" },
        };
      } else if (validated.email === "suresh@parent.com" && (validated.password === "Password123!" || validated.password === "parent123")) {
        user = {
          id: "demo-parent-user-id",
          name: "Suresh Verma",
          email: "suresh@parent.com",
          role: "PARENT",
          parentId: "demo-parent-id",
          parent: { id: "demo-parent-id", name: "Suresh Verma", relationship: "Father" },
          instituteId: "demo-inst-id",
          institute: { id: "demo-inst-id", name: "EduLeap Coaching Academy" },
        };
      } else {
        return errorResponse("Invalid email or password", 401);
      }
    } else {
      if (user.status && user.status !== "Active") {
        return errorResponse("Account is deactivated. Please contact administration.", 403);
      }

      const isValid = await verifyPassword(validated.password, user.passwordHash);
      if (!isValid) {
        return errorResponse("Invalid email or password", 401);
      }
    }

    const studentId = user.student?.id || user.studentId || null;
    const parentId = user.parent?.id || user.parentId || null;
    const facultyId = user.faculty?.id || user.facultyId || null;

    // Sign JWT Token
    const token = signToken({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      instituteId: user.instituteId,
      studentId,
      parentId,
      facultyId,
    });

    const response = successResponse(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          studentId,
          parentId,
          facultyId,
          student: user.student || null,
          parent: user.parent || null,
          faculty: user.faculty || null,
          institute: user.institute || null,
        },
        token,
      },
      "Login successful"
    );

    // Set HTTP-only session cookie
    response.cookies.set("eduleap_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    return handleApiError(error, "Login failed");
  }
}

