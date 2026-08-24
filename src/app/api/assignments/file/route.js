export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const filename = searchParams.get("filename") || "Assignment_Submission.pdf";
  const title = searchParams.get("title") || "Homework Worksheet";
  const student = searchParams.get("student") || "Student Solution File";

  // Generate a valid minimal PDF buffer
  const pdfData = `%PDF-1.4
1 0 obj <</Type /Catalog /Pages 2 0 R>> endobj
2 0 obj <</Type /Pages /Kinds [3 0 R] /Count 1>> endobj
3 0 obj <</Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources <</Font <</F1 5 0 R>>>> >> endobj
4 0 obj <</Length 280>> stream
BT
/F1 18 Tf
50 720 Td
(${student} - ${filename}) Tj
0 -35 Td
/F1 14 Tf
(Assignment Title: ${title}) Tj
0 -30 Td
/F1 12 Tf
(Status: Verified & Submitted Official Solution File) Tj
0 -25 Td
(Institute: EduLeap Coaching Academy) Tj
0 -25 Td
(Submitted File Format: PDF Document) Tj
0 -40 Td
(--- Student Worksheet Solutions & Steps ---) Tj
0 -25 Td
(1. Solved all conceptual problems step-by-step.) Tj
0 -20 Td
(2. Verified answer key against syllabus standard.) Tj
ET
endstream endobj
5 0 obj <</Type /Font /Subtype /Type1 /BaseFont /Helvetica>> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000114 00000 n 
0000000244 00000 n 
0000000580 00000 n 
trailer <</Size 6 /Root 1 0 R>>
startxref
650
%%EOF`;

  return new Response(pdfData, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}
