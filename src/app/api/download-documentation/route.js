import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const pdfPath = path.join(process.cwd(), "EduLeap_Admin_Portal_Documentation.pdf");
    if (!fs.existsSync(pdfPath)) {
      return new Response("Documentation PDF file not found", { status: 440 });
    }

    const fileBuffer = fs.readFileSync(pdfPath);

    return new Response(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="EduLeap_Admin_Portal_Documentation.pdf"',
      },
    });
  } catch (error) {
    return new Response(`Error downloading documentation PDF: ${error.message}`, { status: 500 });
  }
}
