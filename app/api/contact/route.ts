import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          status: 400,
          error: "Bad Request",
          message: "Invalid JSON payload provided.",
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, honeypot } = body;

    // Honeypot anti-spam check (if bot filled hidden field)
    if (honeypot) {
      return NextResponse.json(
        {
          status: 422,
          error: "Unprocessable Entity",
          message: "Spam submission detected.",
        },
        { status: 422 }
      );
    }

    // Required fields validation
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        {
          status: 400,
          error: "Bad Request",
          message: "Name is required and cannot be blank.",
        },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        {
          status: 400,
          error: "Bad Request",
          message: "Email address is required.",
        },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        {
          status: 400,
          error: "Bad Request",
          message: "Please provide a valid email address format (e.g. user@example.com).",
        },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        {
          status: 400,
          error: "Bad Request",
          message: "Message body is required and cannot be blank.",
        },
        { status: 400 }
      );
    }

    if (name.trim().length > 100) {
      return NextResponse.json(
        {
          status: 400,
          error: "Bad Request",
          message: "Name exceeds the maximum allowed length of 100 characters.",
        },
        { status: 400 }
      );
    }

    if (message.trim().length > 5000) {
      return NextResponse.json(
        {
          status: 400,
          error: "Bad Request",
          message: "Message exceeds the maximum allowed length of 5000 characters.",
        },
        { status: 400 }
      );
    }

    // Process valid contact inquiry
    // In production, an email service (Resend / SendGrid / Nodemailer) or DB insertion would occur here.
    const sanitizedSubject = typeof subject === "string" && subject.trim() ? subject.trim() : "General Inquiry";

    // Successful processing (HTTP 200 OK)
    return NextResponse.json(
      {
        status: 200,
        success: true,
        message: "Your message has been received successfully. I will get back to you shortly!",
        data: {
          name: name.trim(),
          email: email.trim(),
          subject: sanitizedSubject,
          receivedAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form submission:", error);
    return NextResponse.json(
      {
        status: 500,
        error: "Internal Server Error",
        message: "An unexpected server error occurred while processing your request. Please try again later or reach out directly via email.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      status: 405,
      error: "Method Not Allowed",
      message: "HTTP GET is not supported on this endpoint. Use POST to send contact messages.",
    },
    {
      status: 405,
      headers: {
        Allow: "POST",
      },
    }
  );
}

export async function PUT() {
  return NextResponse.json(
    {
      status: 405,
      error: "Method Not Allowed",
      message: "HTTP PUT is not supported on this endpoint. Use POST to send contact messages.",
    },
    {
      status: 405,
      headers: {
        Allow: "POST",
      },
    }
  );
}

export async function DELETE() {
  return NextResponse.json(
    {
      status: 405,
      error: "Method Not Allowed",
      message: "HTTP DELETE is not supported on this endpoint. Use POST to send contact messages.",
    },
    {
      status: 405,
      headers: {
        Allow: "POST",
      },
    }
  );
}
