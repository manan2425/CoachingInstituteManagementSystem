import { NextResponse } from "next/server";

/**
 * Standardized API success response
 */
export function successResponse(data, message = "Success", status = 200) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
}

/**
 * Standardized API error response
 */
export function errorResponse(message = "An error occurred", status = 500, errors = null) {
  return NextResponse.json(
    {
      success: false,
      message,
      errors,
    },
    { status }
  );
}

/**
 * Standardized Paginated response
 */
export function paginatedResponse(data, total, page = 1, limit = 10, message = "Success") {
  const totalPages = Math.ceil(total / limit);
  return NextResponse.json(
    {
      success: true,
      message,
      data,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    },
    { status: 200 }
  );
}

/**
 * Handles API errors gracefully (Zod, Prisma, generic)
 */
export function handleApiError(error, customMessage = "Internal Server Error") {
  console.error("API Error:", error);

  // Zod Validation Error
  if (error.name === "ZodError") {
    const formattedErrors = error.errors?.map((err) => ({
      field: err.path.join("."),
      message: err.message,
    }));
    return errorResponse("Validation Failed", 400, formattedErrors);
  }

  // Prisma Known Request Error
  if (error.code) {
    if (error.code === "P2002") {
      const target = error.meta?.target || "Field";
      return errorResponse(`Unique constraint violation: ${target} already exists`, 409);
    }
    if (error.code === "P2025") {
      return errorResponse("Record not found", 404);
    }
  }

  return errorResponse(error.message || customMessage, 500);
}
