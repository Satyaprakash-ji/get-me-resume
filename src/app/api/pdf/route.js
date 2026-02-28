import { NextResponse } from "next/server";
import latex from "node-latex";

export async function POST(req) {
  try {
    const { latex: latexSource } = await req.json();
    // Compile LaTeX to PDF using node-latex
    const pdfStream = latex(latexSource);
    const pdfBuffer = await new Promise((resolve, reject) => {
      const chunks = [];
      pdfStream.on('data', chunk => chunks.push(chunk));
      pdfStream.on('end', () => resolve(Buffer.concat(chunks)));
      pdfStream.on('error', reject);
    });

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=resume.pdf",
      },
    });
  } catch (error) {
    return new NextResponse(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
