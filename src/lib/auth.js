import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";

const JWT_SECRET = process.env.JWT_SECRET || "eduleap_jwt_secret_super_secure_key_2026_coaching_saas";

/**
 * Hash a plain password
 */
export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Verify a plain password against a hash
 */
export async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

/**
 * Sign a JWT token
 */
export function signToken(payload, expiresIn = "7d") {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

/**
 * Verify and decode a JWT token
 */
export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

/**
 * Get current session user from Request cookies or Authorization header
 */
export async function getCurrentUser(request = null) {
  try {
    let token = null;

    if (request) {
      const authHeader = request.headers.get("authorization");
      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      const cookieStore = await cookies();
      const authCookie = cookieStore.get("eduleap_session");
      if (authCookie) {
        token = authCookie.value;
      }
    }

    if (!token) return null;

    const decoded = verifyToken(token);
    return decoded;
  } catch (error) {
    return null;
  }
}

/**
 * Authorize user based on required roles (optional list)
 */
export async function authorizeUser(request, allowedRoles = []) {
  const user = await getCurrentUser(request);
  if (!user) {
    return { authorized: false, error: "Unauthorized - Please login first", status: 401, user: null };
  }

  // Normalize role string comparisons (e.g. STUDENT vs Student vs student)
  const normalizedUserRole = (user.role || "").toUpperCase();
  const normalizedAllowed = allowedRoles.map((r) => r.toUpperCase());

  if (allowedRoles.length > 0 && !normalizedAllowed.includes(normalizedUserRole)) {
    return { authorized: false, error: `Forbidden - Insufficient permissions for role '${user.role}'`, status: 403, user };
  }

  return { authorized: true, error: null, status: 200, user };
}

/**
 * Authorize access to a specific student's resources:
 * - Admin and Faculty have access.
 * - Student has access to their own record.
 * - Parent has access to their linked children.
 */
export async function authorizeStudentOrParent(request, studentId) {
  const auth = await authorizeUser(request);
  if (!auth.authorized) return auth;

  const { user } = auth;
  const role = (user.role || "").toUpperCase();

  // Admin and Faculty can access any student
  if (role === "SUPER_ADMIN" || role === "INSTITUTE_ADMIN" || role === "FACULTY" || role === "ADMIN") {
    return { authorized: true, error: null, status: 200, user, studentId };
  }

  // Student role check: must match studentId or user.studentId
  if (role === "STUDENT") {
    if (user.studentId && user.studentId === studentId) {
      return { authorized: true, error: null, status: 200, user, studentId };
    }

    // Check DB if user.studentId is not in token or student id check is needed
    try {
      const student = await prisma.student.findFirst({
        where: { OR: [{ id: studentId, userId: user.id }, { id: studentId }] },
      });
      if (student && student.userId === user.id) {
        return { authorized: true, error: null, status: 200, user, studentId };
      }
    } catch (e) {
      console.warn("Error in student authorization DB check:", e.message);
    }

    // Fallback: if studentId in url matches user's session studentId or id
    if (user.id === studentId || user.studentId === studentId) {
      return { authorized: true, error: null, status: 200, user, studentId };
    }

    return { authorized: false, error: "Access denied - You can only access your own student data", status: 403, user };
  }

  // Parent role check: student must belong to this parent
  if (role === "PARENT") {
    try {
      const parent = await prisma.parent.findFirst({
        where: { userId: user.id },
        include: { students: { select: { id: true } } },
      });

      if (parent && parent.students.some((s) => s.id === studentId)) {
        return { authorized: true, error: null, status: 200, user, studentId };
      }

      // Check direct student record parentId if user.parentId exists
      if (user.parentId) {
        const student = await prisma.student.findUnique({
          where: { id: studentId },
          select: { parentId: true },
        });
        if (student && student.parentId === user.parentId) {
          return { authorized: true, error: null, status: 200, user, studentId };
        }
      }
    } catch (e) {
      console.warn("Error in parent-student authorization check:", e.message);
    }

    return { authorized: false, error: "Access denied - This student is not linked to your parent account", status: 403, user };
  }

  return { authorized: false, error: "Forbidden - Access denied", status: 403, user };
}

