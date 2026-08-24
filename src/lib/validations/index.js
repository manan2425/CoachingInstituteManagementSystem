import { z } from "zod";

// Student Validation Schema
export const studentSchema = z.object({
  name: z.string().min(2, "Student name must be at least 2 characters"),
  rollNo: z.string().min(2, "Roll number is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email required").optional().or(z.literal("")),
  gender: z.string().optional(),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
  course: z.string().optional(),
  batchId: z.string().optional(),
  batch: z.string().optional(),
  feeStatus: z.enum(["Paid", "Partial", "Overdue", "Pending"]).default("Pending"),
  admissionDate: z.string().optional(),
});

// Faculty Validation Schema
export const facultySchema = z.object({
  name: z.string().min(2, "Faculty name must be at least 2 characters"),
  title: z.string().optional(),
  subject: z.string().min(2, "Subject specialization is required"),
  qualification: z.string().optional(),
  experience: z.string().optional(),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email("Valid email required"),
  rating: z.string().optional().default("4.9"),
  hours: z.string().optional().default("24 hrs / week"),
  color: z.string().optional().default("#2563EB"),
  batches: z.array(z.string()).optional(),
});

// Batch Validation Schema
export const batchSchema = z.object({
  title: z.string().min(2, "Batch title is required"),
  stream: z.string().min(2, "Stream is required"),
  courseId: z.string().optional(),
  facultyId: z.string().optional(),
  faculty: z.string().optional(),
  time: z.string().optional(),
  room: z.string().optional(),
  capacity: z.number().int().positive().default(50),
  status: z.string().default("Active"),
  badgeVariant: z.string().default("default"),
  colorClass: z.string().default("bg-[#2563EB]"),
});

// Course Validation Schema
export const courseSchema = z.object({
  title: z.string().min(2, "Course title is required"),
  batch: z.string().optional(),
  leadInstructor: z.string().optional(),
  overallProgress: z.number().min(0).max(100).default(0),
  completedLessons: z.number().default(0),
  totalLessons: z.number().default(0),
  totalHours: z.number().default(0),
  description: z.string().optional(),
});

// Module Schema
export const courseModuleSchema = z.object({
  title: z.string().min(2, "Module title is required"),
  lessonsCount: z.number().default(10),
  duration: z.string().default("30 Hours"),
  status: z.string().default("Upcoming"),
});

// Fee Collection Schema
export const feePaymentSchema = z.object({
  studentRoll: z.string().min(1, "Student roll number is required"),
  studentName: z.string().optional(),
  batch: z.string().optional(),
  amount: z.number().positive("Amount must be greater than 0"),
  paymentMethod: z.enum(["UPI", "Cash", "Bank Transfer", "Net Banking", "Card"]).default("UPI"),
  remarks: z.string().optional(),
});

// Attendance Record Schema
export const attendanceRecordSchema = z.object({
  batch: z.string().min(1, "Batch name is required"),
  date: z.string().min(1, "Date is required"),
  records: z.array(
    z.object({
      studentId: z.string().optional(),
      rollNo: z.string().optional(),
      status: z.enum(["Present", "Absent", "Late"]),
      remarks: z.string().optional(),
    })
  ),
});

// Exam & Result Schema
export const examSchema = z.object({
  title: z.string().min(2, "Exam title is required"),
  batch: z.string().min(1, "Batch is required"),
  date: z.string().min(1, "Date is required"),
  maxMarks: z.number().default(300),
  status: z.enum(["Scheduled", "Ongoing", "Completed"]).default("Scheduled"),
});

export const marksEntrySchema = z.object({
  studentRoll: z.string().min(1, "Student roll number is required"),
  studentName: z.string().optional(),
  batch: z.string().min(1, "Batch is required"),
  testName: z.string().min(1, "Test name is required"),
  physicsMarks: z.number().min(0).default(0),
  chemMarks: z.number().min(0).default(0),
  mathMarks: z.number().min(0).default(0),
  totalScore: z.number().min(0),
  maxMarks: z.number().default(300),
  percentage: z.string().optional(),
  rank: z.number().optional(),
});

// Expense Schema
export const expenseSchema = z.object({
  title: z.string().min(2, "Expense description is required"),
  category: z.string().min(1, "Category is required"),
  payee: z.string().min(1, "Payee is required"),
  amount: z.number().positive("Amount must be greater than 0"),
  paymentMethod: z.string().default("Bank Transfer"),
  date: z.string().optional(),
});

// Inquiry Schema
export const inquirySchema = z.object({
  studentName: z.string().min(2, "Student name is required"),
  parentName: z.string().optional(),
  phone: z.string().min(10, "Phone is required"),
  email: z.string().email().optional().or(z.literal("")),
  school: z.string().optional(),
  targetCourse: z.string().min(1, "Target course is required"),
  leadSource: z.string().default("Walk-in Desk"),
  followUpDate: z.string().optional(),
  status: z.enum(["New Lead", "Demo Scheduled", "Counseling Done", "Converted", "Dropped"]).default("New Lead"),
});

// Assignment Schema
export const assignmentSchema = z.object({
  title: z.string().min(2, "Assignment title is required"),
  subject: z.string().min(1, "Subject is required"),
  batch: z.string().min(1, "Batch is required"),
  instructor: z.string().optional(),
  dueDate: z.string().min(1, "Due date is required"),
  maxMarks: z.number().default(50),
  totalStudents: z.number().default(50),
  status: z.string().default("Active"),
});

// Announcement Schema
export const announcementSchema = z.object({
  title: z.string().min(2, "Announcement title is required"),
  message: z.string().min(5, "Message must be at least 5 characters"),
  audience: z.string().default("All Students & Parents"),
  category: z.string().default("Exam Alert"),
  priority: z.enum(["Normal", "Urgent"]).default("Normal"),
});

// Settings Schema
export const settingsSchema = z.object({
  instituteName: z.string().min(2, "Institute name is required"),
  tagline: z.string().optional(),
  directorName: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().optional(),
  upiId: z.string().optional(),
  lateFeeFine: z.number().optional().default(50),
  whatsappSenderName: z.string().optional(),
});

// Auth Credentials Schema
export const loginSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Student Self-Registration Schema
export const studentRegisterSchema = z.object({
  name: z.string().min(2, "Student name must be at least 2 characters"),
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z.string().optional(),
  studentId: z.string().optional(),
  rollNo: z.string().optional(),
  instituteId: z.string().optional(),
});

// Parent Registration Schema
export const parentRegisterSchema = z.object({
  name: z.string().min(2, "Parent name must be at least 2 characters"),
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z.string().min(8, "Valid phone number is required"),
  relationship: z.string().optional().default("Parent"),
  studentIds: z.array(z.string()).optional(),
  studentId: z.string().optional(),
});

// Change Password Schema
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required").optional(),
  current_password: z.string().min(1, "Current password is required").optional(),
  newPassword: z.string().min(6, "New password must be at least 6 characters").optional(),
  new_password: z.string().min(6, "New password must be at least 6 characters").optional(),
}).refine((data) => (data.currentPassword || data.current_password) && (data.newPassword || data.new_password), {
  message: "Current password and new password are required",
});

// AI Doubt Solver Schema
export const doubtSolverSchema = z.object({
  question: z.string().min(3, "Question must be at least 3 characters"),
  subjectId: z.string().optional(),
  subject_id: z.any().optional(),
  subject: z.string().optional(),
});

// AI Study Assistant Schema
export const studyAssistantSchema = z.object({
  question: z.string().min(3, "Question or topic is required"),
  subjectId: z.string().optional(),
  subject_id: z.any().optional(),
  subject: z.string().optional(),
  topic: z.string().optional(),
});

// Pay Invoice Schema
export const payInvoiceSchema = z.object({
  amount: z.number().positive("Payment amount must be greater than 0"),
  paymentMethod: z.string().default("UPI"),
  payment_method: z.string().optional(),
  transactionId: z.string().optional(),
  transaction_id: z.string().optional(),
});

// Assignment Submission Schema
export const assignmentSubmitSchema = z.object({
  filename: z.string().optional().default("assignment_submission.pdf"),
  fileUrl: z.string().optional(),
  file_url: z.string().optional(),
  remarks: z.string().optional(),
});

