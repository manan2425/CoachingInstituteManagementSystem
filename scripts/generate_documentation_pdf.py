import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
)

def build_pdf():
    output_filename = "EduLeap_Admin_Portal_Documentation.pdf"
    doc = SimpleDocTemplate(
        output_filename,
        pagesize=letter,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )

    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Title'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=colors.HexColor('#2563EB'),
        alignment=0,
        spaceAfter=6
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#64748B'),
        spaceAfter=15
    )

    h1_style = ParagraphStyle(
        'DocH1',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=14,
        leading=18,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=14,
        spaceAfter=8
    )

    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor('#334155'),
        spaceAfter=6
    )

    bold_body = ParagraphStyle(
        'DocBold',
        parent=body_style,
        fontName='Helvetica-Bold',
        textColor=colors.HexColor('#0F172A')
    )

    table_header_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=11,
        textColor=colors.white
    )

    table_cell_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor('#0F172A')
    )

    story = []

    # Title & Subtitle
    story.append(Paragraph("EduLeap Coaching SaaS — Admin Portal & Backend Documentation", title_style))
    story.append(Paragraph("Comprehensive Architectural Summary of Admin Components, API Routes, Database Schemas, CSV Engines & Multirole Isolation", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#2563EB'), spaceAfter=15))

    # Executive Overview
    story.append(Paragraph("1. Executive Overview", h1_style))
    story.append(Paragraph(
        "Apart from the static frontend UI templates originally provided in <i>CoachingInstituteManagementSystem-main.zip</i>, "
        "a complete, production-grade Next.js App Router full-stack backend system has been constructed and wired. "
        "This includes a relational database architecture (Prisma ORM), 18+ server side API endpoints, 10 interactive creation/management modals, "
        "a universal client-side CSV data exporter, 1-click WhatsApp parent dispatchers, AI circular auto-drafters, dynamic inline PDF file streamers, "
        "and isolated multi-role sign-in portals for Admins, Students, and Parents.",
        body_style
    ))
    story.append(Spacer(1, 10))

    # Admin Modals Table
    story.append(Paragraph("2. Interactive Admin Creation & Action Modals (10 Components)", h1_style))
    
    modals_data = [
        [Paragraph("Modal Component", table_header_style), Paragraph("Admin Page", table_header_style), Paragraph("Action Trigger", table_header_style), Paragraph("Mutation Endpoint / Functionality", table_header_style)],
        [Paragraph("AdmissionModal.jsx", table_cell_style), Paragraph("Header, /, /students, /enquiries", table_cell_style), Paragraph("New Admission, Quick Admission", table_cell_style), Paragraph("Registers new student into batch & creates parent profile (POST /api/students)", table_cell_style)],
        [Paragraph("CourseModal.jsx", table_cell_style), Paragraph("/courses", table_cell_style), Paragraph("Create New Course", table_cell_style), Paragraph("Configures course stream, lead faculty, total hours & lesson counts (POST /api/courses)", table_cell_style)],
        [Paragraph("EditModuleModal.jsx", table_cell_style), Paragraph("/courses", table_cell_style), Paragraph("Edit Module", table_cell_style), Paragraph("Edits syllabus module title, lessons count, duration, and status (Upcoming/In Progress/Completed)", table_cell_style)],
        [Paragraph("BatchModal.jsx", table_cell_style), Paragraph("/batches", table_cell_style), Paragraph("Create New Batch", table_cell_style), Paragraph("Sets classroom venue, student capacity limit, timing schedule, and faculty (POST /api/batches)", table_cell_style)],
        [Paragraph("FacultyModal.jsx", table_cell_style), Paragraph("/faculty", table_cell_style), Paragraph("Add New Educator", table_cell_style), Paragraph("Onboards teachers with subject specializations, qualifications & hours (POST /api/faculty)", table_cell_style)],
        [Paragraph("ScheduleExamModal.jsx", table_cell_style), Paragraph("/exams", table_cell_style), Paragraph("Schedule New Test", table_cell_style), Paragraph("Schedules JEE/NEET mock tests and immediately updates active test roster (POST /api/exams)", table_cell_style)],
        [Paragraph("MarksEntryModal.jsx", table_cell_style), Paragraph("/exams", table_cell_style), Paragraph("Enter Student Marks", table_cell_style), Paragraph("Records subject scores, computes percentiles & AIR rank leaderboard (POST /api/exams/marks)", table_cell_style)],
        [Paragraph("SubmissionsModal.jsx", table_cell_style), Paragraph("/assignments", table_cell_style), Paragraph("View Submissions", table_cell_style), Paragraph("Inspects submitted homework files, opens PDF files, and submits teacher grades (POST /api/assignments/grade)", table_cell_style)],
        [Paragraph("TimetableModal.jsx", table_cell_style), Paragraph("/timetable", table_cell_style), Paragraph("Add Lecture Slot", table_cell_style), Paragraph("Configures weekly timetable slots with room numbers, batches & mentors (POST /api/timetable)", table_cell_style)],
        [Paragraph("FeeModal.jsx & ReceiptModal.jsx", table_cell_style), Paragraph("/fees", table_cell_style), Paragraph("Collect Fee & Issue Receipt", table_cell_style), Paragraph("Front-desk fee collection with live UPI QR code generator & printable receipt format (window.print)", table_cell_style)],
    ]

    t_modals = Table(modals_data, colWidths=[110, 85, 100, 235])
    t_modals.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#2563EB')),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(t_modals)
    story.append(Spacer(1, 14))

    # Backend API Endpoints Table
    story.append(Paragraph("3. Backend API Endpoints Reference (18+ Routes)", h1_style))
    
    api_data = [
        [Paragraph("API Endpoint", table_header_style), Paragraph("HTTP Method", table_header_style), Paragraph("Category", table_header_style), Paragraph("Backend Action / Business Logic", table_header_style)],
        [Paragraph("/api/auth/login", table_cell_style), Paragraph("POST", table_cell_style), Paragraph("Auth & Security", table_cell_style), Paragraph("Unified multi-role login for Admin, Student, Parent, and Faculty; returns JWT token", table_cell_style)],
        [Paragraph("/api/students", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Students", table_cell_style), Paragraph("Fetches student directory with filter parameters; registers new enrolled student admissions", table_cell_style)],
        [Paragraph("/api/courses", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Curriculum", table_cell_style), Paragraph("Retrieves courses with syllabus breakdown modules; creates new course structures", table_cell_style)],
        [Paragraph("/api/courses/[id]/modules", table_cell_style), Paragraph("POST", table_cell_style), Paragraph("Admin / Curriculum", table_cell_style), Paragraph("Adds structured syllabus module to an existing course curriculum", table_cell_style)],
        [Paragraph("/api/batches", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Batches", table_cell_style), Paragraph("Fetches batch capacities & schedules; provisions new classroom batches", table_cell_style)],
        [Paragraph("/api/faculty", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Mentors", table_cell_style), Paragraph("Returns teacher directory & weekly hours; onboards new subject educators", table_cell_style)],
        [Paragraph("/api/exams", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Exams", table_cell_style), Paragraph("Fetches exam list; schedules new JEE/NEET mock tests with fallback resilience", table_cell_style)],
        [Paragraph("/api/exams/marks", table_cell_style), Paragraph("POST", table_cell_style), Paragraph("Admin / Analytics", table_cell_style), Paragraph("Saves subject-wise scores, calculates overall total, percentile & batch AIR rank", table_cell_style)],
        [Paragraph("/api/assignments", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Homework", table_cell_style), Paragraph("Dispatches practice worksheets to batches; fetches submitted files ledger", table_cell_style)],
        [Paragraph("/api/assignments/grade", table_cell_style), Paragraph("POST", table_cell_style), Paragraph("Admin / Homework", table_cell_style), Paragraph("Submits faculty marks & feedback remarks for student submitted assignments", table_cell_style)],
        [Paragraph("/api/assignments/file", table_cell_style), Paragraph("GET", table_cell_style), Paragraph("Dynamic PDF Streamer", table_cell_style), Paragraph("Generates and streams inline PDF binary data directly to browser tabs when file link is clicked", table_cell_style)],
        [Paragraph("/api/timetable", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Timetable", table_cell_style), Paragraph("Weekly timetable slot scheduler & teacher room assignment mutations", table_cell_style)],
        [Paragraph("/api/fees", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Finance", table_cell_style), Paragraph("Logs front-desk fee payment vouchers, updates due balances & generates dynamic UPI QR code", table_cell_style)],
        [Paragraph("/api/expenses", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / Finance", table_cell_style), Paragraph("Logs operational expense vouchers and calculates net financial surplus/margin", table_cell_style)],
        [Paragraph("/api/enquiries", table_cell_style), Paragraph("GET, POST", table_cell_style), Paragraph("Admin / CRM Leads", table_cell_style), Paragraph("Manages admission leads pipeline (New -> Counseling -> Demo -> Converted)", table_cell_style)],
        [Paragraph("/api/ai/draft", table_cell_style), Paragraph("POST", table_cell_style), Paragraph("AI Intelligence", table_cell_style), Paragraph("AI notice circular auto-drafter for parent notices, WhatsApp messages & study plans", table_cell_style)],
        [Paragraph("/api/student/dashboard", table_cell_style), Paragraph("GET", table_cell_style), Paragraph("Student Portal", table_cell_style), Paragraph("Aggregates attendance %, test percentiles, upcoming lectures & AI weak topic diagnostics", table_cell_style)],
        [Paragraph("/api/parent/dashboard", table_cell_style), Paragraph("GET", table_cell_style), Paragraph("Parent Portal", table_cell_style), Paragraph("Multi-ward switcher, fee installment breakdown, payment receipts & PTM circulars", table_cell_style)],
    ]

    t_api = Table(api_data, colWidths=[120, 60, 95, 255])
    t_api.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#4F46E5')),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))
    story.append(t_api)
    story.append(Spacer(1, 14))

    # Features & Integrations
    story.append(Paragraph("4. Key Platform Services & Utilities Built", h1_style))
    
    story.append(Paragraph("<b>A. Universal Client-Side CSV Export Engine (src/lib/export-utils.js)</b>", bold_body))
    story.append(Paragraph(
        "Built a UTF-8 Byte Order Mark (BOM) compatible CSV exporter supporting MS Excel and Google Sheets. "
        "Integrated export buttons on Students Directory, Exam Scorecards, Fee Ledgers, Expense Ledgers, and Admission Inquiries tables.",
        body_style
    ))

    story.append(Paragraph("<b>B. Automated WhatsApp & Parent Communication Triggers</b>", bold_body))
    story.append(Paragraph(
        "1-Click WhatsApp integration across Dashboard (Fee Reminders), Exam Scorecards (Detailed Subject Reports & Percentiles), "
        "Attendance (Absent Warnings to Parents), and Fee Ledger (UPI payment request links).",
        body_style
    ))

    story.append(Paragraph("<b>C. Multirole Portal & Layout Isolation Mechanism (src/app/layout.js)</b>", bold_body))
    story.append(Paragraph(
        "Integrated path-based layout isolation in RootLayout. Admin Sidebar and Top Navbar are rendered ONLY on Admin management routes. "
        "Student Desk (/student/dashboard), Parent Desk (/parent/dashboard), and Sign In (/login) render standalone, clean portal interfaces.",
        body_style
    ))
    story.append(Spacer(1, 10))

    # Credentials Reference Table
    story.append(Paragraph("5. Default Demo Login Credentials Reference", h1_style))

    cred_data = [
        [Paragraph("Role / Portal", table_header_style), Paragraph("Email Credential", table_header_style), Paragraph("Password", table_header_style), Paragraph("Portal Features & Access Summary", table_header_style)],
        [Paragraph("Admin Console", table_cell_style), Paragraph("admin@eduleap.edu", table_cell_style), Paragraph("admin123", table_cell_style), Paragraph("Full administrative access to courses, batches, faculty, fees, exams, timetable, and leads", table_cell_style)],
        [Paragraph("Student Portal", table_cell_style), Paragraph("rahul@student.com", table_cell_style), Paragraph("Password123!", table_cell_style), Paragraph("Rahul Verma (EL-4080): Attendance %, homework PDF downloads, AIR ranks, AI Doubt Solver", table_cell_style)],
        [Paragraph("Parent Desk", table_cell_style), Paragraph("suresh@parent.com", table_cell_style), Paragraph("Password123!", table_cell_style), Paragraph("Suresh Verma: Multi-ward monitoring, fee installment ledger, UPI payment link & PTM notices", table_cell_style)],
    ]

    t_cred = Table(cred_data, colWidths=[100, 115, 80, 235])
    t_cred.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#7C3AED')),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(t_cred)

    # Build Document
    doc.build(story)
    print(f"PDF documentation successfully created: {output_filename}")

if __name__ == "__main__":
    build_pdf()
