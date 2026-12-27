import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!fullName || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide your full name and a valid email address." },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `CT-${new Date().getFullYear()}-${randomCode}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: `Thank you, ${fullName}! Our Sri Lanka travel specialists at CALLO TRAVEL (PVT) LTD (Galle Road, Colombo 06) have received your request and will reply to ${email} with a tailor-made proposal within 12 hours.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
