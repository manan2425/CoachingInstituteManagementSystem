import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)

def build_roadmap_pdf():
    output_filename = "EduLeap_Remaining_Roadmap_Documentation.pdf"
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
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#7C3AED'),
        alignment=0,
        spaceAfter=6
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10.5,
        leading=14,
        textColor=colors.HexColor('#64748B'),
        spaceAfter=14
    )

    h1_style = ParagraphStyle(
        'DocH1',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=13.5,
        leading=17,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=12,
        spaceAfter=8
    )

    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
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
        fontSize=8.5,
        leading=11,
        textColor=colors.white
    )

    table_cell_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#0F172A')
    )

    story = []

    # Title Banner
    story.append(Paragraph("EduLeap Coaching SaaS — Production Deployment & Extensions Roadmap", title_style))
    story.append(Paragraph("Detailed Guide of Optional Future Enhancements, Production Integrations & Deployment Requirements", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#7C3AED'), spaceAfter=14))

    # Executive Overview
    story.append(Paragraph("1. Current System Completion Status", h1_style))
    story.append(Paragraph(
        "The core architecture of the <b>EduLeap Coaching SaaS Platform</b> is 100% complete and fully operational. "
        "All 10 Admin Creation & Action Modals, Universal UTF-8 BOM CSV Data Exporters, Dynamic Submitted Assignment PDF Streamers, "
        "1-Click WhatsApp Communication Triggers, AI Notice Circular Drafters, Prisma Database Architecture, and isolated Multirole Portals "
        "(Admin, Student, Parent) have been implemented and verified with zero lint errors.",
        body_style
    ))
    story.append(Spacer(1, 8))

    # Roadmap Matrix Table
    story.append(Paragraph("2. Remaining Extension Capabilities Matrix", h1_style))

    roadmap_data = [
        [Paragraph("Feature Extension", table_header_style), Paragraph("Current Implementation", table_header_style), Paragraph("Production Step Required", table_header_style), Paragraph("Priority Level", table_header_style)],
        [
            Paragraph("1. Live Payment Gateway (Razorpay / Cashfree)", table_cell_style),
            Paragraph("Front-desk fee collection, dynamic UPI QR code generator & printable receipt modal", table_cell_style),
            Paragraph("Add Razorpay API keys & Webhook handler (/api/webhooks/razorpay) for auto fee reconciliation", table_cell_style),
            Paragraph("High (For Online Fees)", table_cell_style)
        ],
        [
            Paragraph("2. Background SMS / Email Gateway (MSG91 / SendGrid)", table_cell_style),
            Paragraph("1-Click WhatsApp web/app dispatch for fee dues, report cards & attendance warnings", table_cell_style),
            Paragraph("Connect SendGrid or MSG91 API keys for silent background SMS & Email alerts", table_cell_style),
            Paragraph("Medium (Optional)", table_cell_style)
        ],
        [
            Paragraph("3. Live Online Class Integration (Zoom / Google Meet)", table_cell_style),
            Paragraph("Weekly timetable slot scheduler with room numbers, target batches & assigned mentors", table_cell_style),
            Paragraph("Embed Zoom Web SDK or add dynamic Google Meet links to timetable for hybrid coaching", table_cell_style),
            Paragraph("Medium (Hybrid Classes)", table_cell_style)
        ],
        [
            Paragraph("4. Mobile Web PWA & Push Notifications", table_cell_style),
            Paragraph("Fully responsive mobile layout across desktop, tablet, and smartphone screens", table_cell_style),
            Paragraph("Register Web Push Service Worker for instant device notifications on new marks & notices", table_cell_style),
            Paragraph("Low (Enhancement)", table_cell_style)
        ],
        [
            Paragraph("5. Cloud Database Migration (Neon / Supabase / AWS)", table_cell_style),
            Paragraph("Local PostgreSQL / Prisma ORM relational schema with seed script (prisma/seed.js)", table_cell_style),
            Paragraph("Update DATABASE_URL in .env to a cloud-hosted Neon or Supabase PostgreSQL instance for Vercel deployment", table_cell_style),
            Paragraph("High (For Cloud Hosting)", table_cell_style)
        ],
    ]

    t_roadmap = Table(roadmap_data, colWidths=[120, 140, 200, 70])
    t_roadmap.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#7C3AED')),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#CBD5E1')),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(t_roadmap)
    story.append(Spacer(1, 14))

    # Implementation Steps Detail
    story.append(Paragraph("3. Technical Implementation Roadmap for Production", h1_style))

    story.append(Paragraph("<b>Step 1: Deploying Database to Cloud (Neon / Supabase PostgreSQL)</b>", bold_body))
    story.append(Paragraph(
        "1. Create a free cloud PostgreSQL database on Neon.tech or Supabase.com.<br/>"
        "2. Copy the production connection string and update <code>DATABASE_URL</code> in your <code>.env</code> file.<br/>"
        "3. Run <code>npx prisma db push</code> followed by <code>node prisma/seed.js</code> to populate production tables.",
        body_style
    ))

    story.append(Paragraph("<b>Step 2: Connecting Razorpay Payment Gateway</b>", bold_body))
    story.append(Paragraph(
        "1. Obtain <code>RAZORPAY_KEY_ID</code> and <code>RAZORPAY_KEY_SECRET</code> from your Razorpay Dashboard.<br/>"
        "2. Create a webhook endpoint at <code>src/app/api/webhooks/razorpay/route.js</code> to listen for <code>payment.captured</code> events.<br/>"
        "3. Automatically update the student's <code>FeePayment</code> record to 'Paid' upon webhook confirmation.",
        body_style
    ))

    story.append(Paragraph("<b>Step 3: Hosting Next.js Application on Vercel</b>", bold_body))
    story.append(Paragraph(
        "1. Push your repository to GitHub.<br/>"
        "2. Import the project on Vercel.com.<br/>"
        "3. Add environment variables (<code>DATABASE_URL</code>, <code>JWT_SECRET</code>) in Vercel settings and deploy.",
        body_style
    ))

    # Build Document
    doc.build(story)
    print(f"Roadmap PDF documentation successfully created: {output_filename}")

if __name__ == "__main__":
    build_roadmap_pdf()
