import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding EduLeap Coaching SaaS Database...");

  const passwordHash = await bcrypt.hash("admin123", 10);

  // 1. Create or upsert Institute
  const institute = await prisma.institute.upsert({
    where: { code: "EDUL-001" },
    update: {},
    create: {
      name: "EduLeap Coaching Academy",
      code: "EDUL-001",
      tagline: "Learn Smarter. Perform Better. Leap Ahead.",
      directorName: "Dr. Rajesh Sharma",
      phone: "+91 98111 22334",
      email: "admin@eduleap.edu",
      address: "Plot 14, Main Road, Sector 62, Noida, UP - 201301",
      upiId: "eduleap@okaxis",
      lateFeeFine: 50,
      whatsappSender: "EduLeap Official Desk",
      status: "Active",
    },
  });

  console.log(`✅ Institute created: ${institute.name}`);

  // 2. Create Admin User
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@eduleap.edu" },
    update: {},
    create: {
      instituteId: institute.id,
      name: "Dr. Rajesh Sharma",
      email: "admin@eduleap.edu",
      passwordHash,
      role: "INSTITUTE_ADMIN",
      phone: "+91 98111 22334",
      status: "Active",
    },
  });

  console.log(`✅ Admin user created: ${adminUser.email}`);

  // 3. Create Faculty
  const facultyData = [
    {
      name: "Prof. H.C. Verma",
      title: "Senior Physics Faculty",
      subject: "Physics (JEE / NEET)",
      qualification: "Ph.D. in Physics, IIT Kanpur",
      experience: "18+ Years Experience",
      phone: "+91 98111 00112",
      email: "hcverma@eduleap.com",
      rating: "4.95",
      hoursPerWeek: "24 hrs / week",
      color: "#2563EB",
    },
    {
      name: "Dr. Ananya Sen",
      title: "Head of Biology Department",
      subject: "Botany & Zoology",
      qualification: "M.D. / Ph.D. AIIMS",
      experience: "14+ Years Experience",
      phone: "+91 98222 00223",
      email: "ananya.sen@eduleap.com",
      rating: "4.92",
      hoursPerWeek: "20 hrs / week",
      color: "#7C3AED",
    },
    {
      name: "Er. Amit Kumar",
      title: "Senior Mathematics Mentor",
      subject: "Mathematics & Calculus",
      qualification: "B.Tech IIT Delhi",
      experience: "12+ Years Experience",
      phone: "+91 98333 00334",
      email: "amit.kumar@eduleap.com",
      rating: "4.88",
      hoursPerWeek: "26 hrs / week",
      color: "#4F46E5",
    },
    {
      name: "Dr. Rastogi",
      title: "Organic Chemistry Specialist",
      subject: "Chemistry (Physical & Organic)",
      qualification: "Ph.D. Chemistry, DU",
      experience: "15+ Years Experience",
      phone: "+91 98444 00445",
      email: "dr.rastogi@eduleap.com",
      rating: "4.90",
      hoursPerWeek: "22 hrs / week",
      color: "#10B981",
    },
  ];

  const facultyRecords = [];
  for (const f of facultyData) {
    const faculty = await prisma.faculty.create({
      data: {
        instituteId: institute.id,
        name: f.name,
        title: f.title,
        subject: f.subject,
        qualification: f.qualification,
        experience: f.experience,
        phone: f.phone,
        email: f.email,
        rating: f.rating,
        hoursPerWeek: f.hoursPerWeek,
        color: f.color,
      },
    });
    facultyRecords.push(faculty);
  }

  // 4. Create Courses
  const coursesData = [
    {
      title: "BscIT Information Technology Course",
      batchName: "BscIT Batch 2024",
      leadFacultyId: facultyRecords[2]?.id,
      overallProgress: 72,
      completedLessons: 36,
      totalLessons: 50,
      totalHours: 120,
      modules: [
        { title: "Module 1: Basic Databases & SQL Fundamentals", lessonsCount: 15, duration: "30 Hours", status: "Completed", order: 1 },
        { title: "Module 2: Client Side Scripting & Web Frameworks", lessonsCount: 15, duration: "40 Hours", status: "In Progress", order: 2 },
        { title: "Module 3: Advanced Computing & Distributed Architecture", lessonsCount: 20, duration: "50 Hours", status: "Upcoming", order: 3 },
      ]
    },
    {
      title: "IIT-JEE Advanced Mastermind Program",
      batchName: "JEE Mastermind 2026",
      leadFacultyId: facultyRecords[0]?.id,
      overallProgress: 78,
      completedLessons: 62,
      totalLessons: 80,
      totalHours: 240,
      modules: [
        { title: "Module 1: Mechanics, Rotational Motion & Energy", lessonsCount: 25, duration: "75 Hours", status: "Completed", order: 1 },
        { title: "Module 2: Electromagnetism, Optics & Modern Physics", lessonsCount: 30, duration: "90 Hours", status: "In Progress", order: 2 },
        { title: "Module 3: Organic Reaction Mechanisms & Calculus", lessonsCount: 25, duration: "75 Hours", status: "Upcoming", order: 3 },
      ]
    },
    {
      title: "NEET Medical Achievers Biology & Chemistry",
      batchName: "NEET Super 30",
      leadFacultyId: facultyRecords[1]?.id,
      overallProgress: 85,
      completedLessons: 68,
      totalLessons: 80,
      totalHours: 220,
      modules: [
        { title: "Module 1: Cell Biology, Genetics & Evolution", lessonsCount: 30, duration: "80 Hours", status: "Completed", order: 1 },
        { title: "Module 2: Human Physiology & Plant Anatomy", lessonsCount: 30, duration: "80 Hours", status: "In Progress", order: 2 },
        { title: "Module 3: Biomolecules & Organic Synthesis", lessonsCount: 20, duration: "60 Hours", status: "Upcoming", order: 3 },
      ]
    }
  ];

  const courseRecords = [];
  for (const c of coursesData) {
    const course = await prisma.course.create({
      data: {
        instituteId: institute.id,
        title: c.title,
        batchName: c.batchName,
        leadFacultyId: c.leadFacultyId,
        overallProgress: c.overallProgress,
        completedLessons: c.completedLessons,
        totalLessons: c.totalLessons,
        totalHours: c.totalHours,
        modules: {
          create: c.modules,
        }
      },
    });
    courseRecords.push(course);
  }

  // 5. Create Batches
  const batchesData = [
    {
      courseId: courseRecords[1].id,
      facultyId: facultyRecords[0]?.id,
      title: "JEE Mastermind 2026",
      stream: "IIT-JEE Advanced",
      scheduleTime: "07:30 AM - 10:30 AM (Mon-Fri)",
      room: "Hall A (Smart Room 101)",
      capacity: 50,
      enrolledCount: 44,
      status: "Active",
      badgeVariant: "default",
      colorClass: "bg-[#2563EB]",
    },
    {
      courseId: courseRecords[2].id,
      facultyId: facultyRecords[1]?.id,
      title: "NEET Super 30",
      stream: "NEET Medical Achievers",
      scheduleTime: "11:00 AM - 02:00 PM (Mon-Sat)",
      room: "Biology Lab 202",
      capacity: 30,
      enrolledCount: 29,
      status: "Near Capacity",
      badgeVariant: "ai",
      colorClass: "bg-[#7C3AED]",
    },
    {
      courseId: courseRecords[0].id,
      facultyId: facultyRecords[2]?.id,
      title: "Class 10 Foundation (CBSE/ICSE)",
      stream: "Pre-Nurture Board 10",
      scheduleTime: "04:00 PM - 07:00 PM (Tue-Sun)",
      room: "Hall C (Room 104)",
      capacity: 45,
      enrolledCount: 38,
      status: "Active",
      badgeVariant: "secondary",
      colorClass: "bg-[#4F46E5]",
    },
    {
      courseId: courseRecords[1].id,
      facultyId: facultyRecords[3]?.id,
      title: "Class 12 Boards Rankers",
      stream: "Physics & Chemistry Crash",
      scheduleTime: "05:30 PM - 08:30 PM (Daily)",
      room: "Auditorium Main",
      capacity: 50,
      enrolledCount: 50,
      status: "FULL",
      badgeVariant: "destructive",
      colorClass: "bg-[#EF4444]",
    },
  ];

  const batchRecords = [];
  for (const b of batchesData) {
    const batch = await prisma.batch.create({
      data: b,
    });
    batchRecords.push(batch);
  }

  // 6. Create Parents & Students
  const studentsData = [
    {
      rollNo: "EL-4082",
      name: "Aarav Sharma",
      gender: "Male",
      phone: "+91 98765 43210",
      email: "aarav.s@gmail.com",
      feeStatus: "Paid",
      parentName: "Ramesh Sharma",
      parentPhone: "+91 98111 22334",
      batchId: batchRecords[0].id,
      course: "IIT-JEE Advanced",
    },
    {
      rollNo: "EL-4083",
      name: "Ananya Roy",
      gender: "Female",
      phone: "+91 98765 12345",
      email: "ananya.r@gmail.com",
      feeStatus: "Partial",
      parentName: "Sunil Roy",
      parentPhone: "+91 98222 33445",
      batchId: batchRecords[1].id,
      course: "NEET Medical Achievers",
    },
    {
      rollNo: "EL-4080",
      name: "Rohan Verma",
      gender: "Male",
      phone: "+91 98765 99887",
      email: "rohan.v@gmail.com",
      feeStatus: "Paid",
      parentName: "Vijay Verma",
      parentPhone: "+91 98333 44556",
      batchId: batchRecords[2].id,
      course: "Class 10 Foundation",
    },
    {
      rollNo: "EL-4078",
      name: "Priya Nair",
      gender: "Female",
      phone: "+91 98765 55443",
      email: "priya.n@gmail.com",
      feeStatus: "Overdue",
      parentName: "Deepak Nair",
      parentPhone: "+91 98444 55667",
      batchId: batchRecords[3].id,
      course: "Class 12 Physics",
    },
    {
      rollNo: "EL-5520",
      name: "Kshitij Gupta",
      gender: "Male",
      phone: "+91 98765 66778",
      email: "kshitij@gmail.com",
      feeStatus: "Paid",
      parentName: "Alok Gupta",
      parentPhone: "+91 98555 66778",
      batchId: batchRecords[0].id,
      course: "IIT-JEE Advanced",
    },
    {
      rollNo: "EL-3990",
      name: "Isha Malhotra",
      gender: "Female",
      phone: "+91 98765 77889",
      email: "isha.m@gmail.com",
      feeStatus: "Overdue",
      parentName: "Vikram Malhotra",
      parentPhone: "+91 98666 77889",
      batchId: batchRecords[1].id,
      course: "NEET Medical Achievers",
    },
  ];

  for (const s of studentsData) {
    // Create Student & Parent User logins
    let studentUserId = null;
    let parentUserId = null;

    const studentPasswordHash = await bcrypt.hash("Password123!", 10);
    const parentPasswordHash = await bcrypt.hash("Password123!", 10);


    if (s.email === "rohan.v@gmail.com" || s.rollNo === "EL-4080") {
      // Seed Demo Student Login: rahul@student.com
      const studentUser = await prisma.user.upsert({
        where: { email: "rahul@student.com" },
        update: {},
        create: {
          instituteId: institute.id,
          name: s.name,
          email: "rahul@student.com",
          passwordHash: studentPasswordHash,
          phone: s.phone,
          role: "STUDENT",
          status: "Active",
        },
      });
      studentUserId = studentUser.id;

      // Seed Demo Parent Login: suresh@parent.com
      const parentUser = await prisma.user.upsert({
        where: { email: "suresh@parent.com" },
        update: {},
        create: {
          instituteId: institute.id,
          name: s.parentName,
          email: "suresh@parent.com",
          passwordHash: parentPasswordHash,
          phone: s.parentPhone,
          role: "PARENT",
          status: "Active",
        },
      });
      parentUserId = parentUser.id;
    }

    const parent = await prisma.parent.create({
      data: {
        userId: parentUserId,
        name: s.parentName,
        phone: s.parentPhone,
        email: parentUserId ? "suresh@parent.com" : null,
      },
    });

    const student = await prisma.student.create({
      data: {
        instituteId: institute.id,
        userId: studentUserId,
        parentId: parent.id,
        rollNo: s.rollNo,
        name: s.name,
        email: s.email,
        phone: s.phone,
        gender: s.gender,
        feeStatus: s.feeStatus,
        enrollments: {
          create: {
            batchId: s.batchId,
          },
        },
      },
    });

    // Create Sample Invoice & Payment
    const totalFee = s.course.includes("JEE") ? 65000 : s.course.includes("NEET") ? 75000 : 35000;
    const paidAmount = s.feeStatus === "Paid" ? totalFee : s.feeStatus === "Partial" ? 40000 : 0;
    const pendingAmount = totalFee - paidAmount;

    const invoice = await prisma.invoice.create({
      data: {
        studentId: student.id,
        invoiceNumber: `INV-${s.rollNo}`,
        totalFee,
        paidAmount,
        pendingAmount,
        dueDate: new Date(Date.now() + 15 * 86400000),
        status: s.feeStatus,
      },
    });

    if (paidAmount > 0) {
      await prisma.payment.create({
        data: {
          invoiceId: invoice.id,
          studentId: student.id,
          receiptNo: `RCT-${Math.floor(10000 + Math.random() * 90000)}`,
          amount: paidAmount,
          paymentMethod: "UPI",
          status: "Success",
        },
      });
    }

    // Seed Attendance records for demo student
    if (studentUserId) {
      await prisma.attendance.createMany({
        data: [
          { studentId: student.id, batchId: s.batchId, date: new Date("2026-08-16"), status: "Present", remarks: "On time" },
          { studentId: student.id, batchId: s.batchId, date: new Date("2026-08-17"), status: "Present", remarks: "On time" },
          { studentId: student.id, batchId: s.batchId, date: new Date("2026-08-18"), status: "Present", remarks: "Active participation" },
        ],
        skipDuplicates: true,
      });

      // Seed AI Insights
      await prisma.aIInsight.createMany({
        data: [
          {
            studentId: student.id,
            insightType: "Strength",
            riskLevel: "Low",
            insight: "Consistently scoring 90%+ in Mechanics and Differential Calculus with top speed accuracy.",
            recommendation: "Attempt Level 3 Advanced Olympiad problems.",
          },
          {
            studentId: student.id,
            insightType: "Weakness",
            riskLevel: "Medium",
            insight: "Missed 2 organic synthesis questions on carbonyl reactions in recent unit tests.",
            recommendation: "Review Aldol & Cannizzaro mechanism notes in Study Materials section.",
          },
        ],
      });

      // Seed Notifications
      await prisma.notification.createMany({
        data: [
          {
            userId: studentUserId,
            title: "Exam Alert: JEE Mock #5",
            desc: "Your JEE Advanced Full Mock Test #5 is scheduled for Sunday 9:00 AM.",
            type: "warning",
            isRead: false,
          },
          {
            userId: studentUserId,
            title: "Assignment Graded",
            desc: "Prof. H.C. Verma graded your Rotational Motion Worksheet: 92/100 (A+).",
            type: "success",
            isRead: false,
          },
        ],
      });

      if (parentUserId) {
        await prisma.notification.create({
          data: {
            userId: parentUserId,
            title: "PTM Notice for NEET / JEE Batches",
            desc: "Upcoming Parent-Teacher Meeting scheduled for discussing student academic progress.",
            type: "warning",
            isRead: false,
          },
        });
      }
    }
  }

  // 7. Create Expenses
  const expensesData = [
    { receiptNo: "EXP-98101", title: "Faculty Honorarium - Prof. H.C. Verma", category: "Faculty Payout", amount: 65000, payee: "Prof. H.C. Verma", paymentMethod: "Bank Transfer" },
    { receiptNo: "EXP-98102", title: "Monthly Campus Rent - Sector 62 Main Building", category: "Campus Rent & Utilities", amount: 120000, payee: "Noida Sector 62 Complex", paymentMethod: "NEFT" },
    { receiptNo: "EXP-98103", title: "Printing 500 Copies of JEE Advanced Module Books", category: "Printing & DPP Material", amount: 38500, payee: "Express Press Printers", paymentMethod: "UPI GPay" },
    { receiptNo: "EXP-98104", title: "Electricity & High-Speed Optical Fiber Internet", category: "Campus Rent & Utilities", amount: 18200, payee: "NPCL Electric", paymentMethod: "Net Banking" },
    { receiptNo: "EXP-98105", title: "Digital Pamphlets & Facebook/Instagram Local Ads", category: "Marketing & Pamphlets", amount: 15000, payee: "Meta Ads", paymentMethod: "Credit Card" },
  ];

  for (const exp of expensesData) {
    await prisma.expense.create({
      data: {
        instituteId: institute.id,
        ...exp,
      },
    });
  }

  // 8. Create Inquiries / Leads
  const inquiriesData = [
    { studentName: "Ishan Verma", parentName: "Vijay Verma", phone: "+91 98765 11223", school: "DPS Sector 30 (Class 10)", targetCourse: "IIT-JEE Advanced (2 Year)", leadSource: "Walk-in Desk", status: "DEMO_SCHEDULED" },
    { studentName: "Meera Sen", parentName: "Dr. Alok Sen", phone: "+91 98765 33445", school: "Springdales School", targetCourse: "NEET Medical Achievers", leadSource: "Website Form", status: "COUNSELING_DONE" },
    { studentName: "Kabir Malhotra", parentName: "Sunil Malhotra", phone: "+91 98765 55667", school: "Amity International", targetCourse: "Class 10 Foundation", leadSource: "Parent Referral", status: "NEW_LEAD" },
    { studentName: "Riya Kapoor", parentName: "Rajesh Kapoor", phone: "+91 98765 77889", school: "Modern School", targetCourse: "Class 12 Physics Crash", leadSource: "Social Media Ad", status: "CONVERTED" },
  ];

  for (const inq of inquiriesData) {
    await prisma.inquiry.create({
      data: {
        instituteId: institute.id,
        ...inq,
      },
    });
  }

  // 9. Create Announcements
  const announcementsData = [
    { title: "Independence Day Holiday & Special Doubts Session Notice", audience: "All Students & Parents", category: "Holiday Notice", priority: "Normal", message: "Special physics doubt clearance session on August 15th.", sentCount: 1248 },
    { title: "JEE Advanced Full-Length Mock Test #5 Rescheduled to Sunday", audience: "JEE Mastermind 2026 Batch", category: "Exam Alert", priority: "Urgent", message: "Mock test #5 will be conducted from 9:00 AM to 12:00 PM.", sentCount: 44 },
    { title: "Mandatory Parent-Teacher Meeting (PTM) for NEET Super 30", audience: "NEET Super 30 Parents", category: "PTM Notice", priority: "Urgent", message: "PTM scheduled for discussing botany performance.", sentCount: 30 },
  ];

  for (const ann of announcementsData) {
    await prisma.announcement.create({
      data: {
        instituteId: institute.id,
        ...ann,
      },
    });
  }

  // 10. Create Study Materials
  await prisma.studyMaterial.createMany({
    data: [
      {
        instituteId: institute.id,
        facultyId: facultyRecords[0]?.id,
        batchId: batchRecords[0]?.id,
        title: "Mechanics, Rotational Motion & Energy Theory Notes",
        subject: "Physics (IIT-JEE)",
        format: "PDF Module",
        fileUrl: "https://eduleap.edu/downloads/physics_mechanics_vol1.pdf",
        downloads: 142,
      },
      {
        instituteId: institute.id,
        facultyId: facultyRecords[0]?.id,
        batchId: batchRecords[0]?.id,
        title: "Daily Practice Problem (DPP) #14 - Electromagnetism",
        subject: "Physics (IIT-JEE)",
        format: "PDF Worksheet",
        fileUrl: "https://eduleap.edu/downloads/physics_dpp_14.pdf",
        downloads: 98,
      },
      {
        instituteId: institute.id,
        facultyId: facultyRecords[3]?.id,
        batchId: batchRecords[0]?.id,
        title: "Organic Reaction Mechanisms Quick Revision Mindmap",
        subject: "Chemistry",
        format: "Infographic PDF",
        fileUrl: "https://eduleap.edu/downloads/chem_organic_mindmap.pdf",
        downloads: 165,
      },
    ],
  });

  // 11. Create Timetable Schedule
  await prisma.timetable.createMany({
    data: [
      { batchId: batchRecords[0].id, facultyId: facultyRecords[0]?.id, day: "Monday", timeSlot: "08:00 AM - 09:30 AM", subjectName: "Physics - Electromagnetism", room: "Hall A (Room 101)", status: "Completed" },
      { batchId: batchRecords[0].id, facultyId: facultyRecords[2]?.id, day: "Monday", timeSlot: "09:45 AM - 11:15 AM", subjectName: "Mathematics - Calculus", room: "Hall A (Room 101)", status: "Upcoming" },
      { batchId: batchRecords[0].id, facultyId: facultyRecords[3]?.id, day: "Tuesday", timeSlot: "08:00 AM - 09:30 AM", subjectName: "Chemistry - Reaction Mechanisms", room: "Chemistry Lab 201", status: "Upcoming" },
    ],
  });

  console.log("✨ Seed completed successfully!");
  console.log("👉 Admin Login:    admin@eduleap.edu / admin123");
  console.log("👉 Student Login:  rahul@student.com / Password123!");
  console.log("👉 Parent Login:   suresh@parent.com / Password123!");
}

main()
  .catch((e) => {
    console.error("Error during seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

