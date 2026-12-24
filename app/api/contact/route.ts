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

    const sanitizedSubject =
      typeof subject === "string" && subject.trim()
        ? subject.trim().slice(0, 150)
        : "General Inquiry";

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (!resendApiKey) {
      return NextResponse.json(
        {
          status: 503,
          success: false,
          error: "Service Unavailable",
          message:
            "The message service is not configured yet, so your message was not sent. Please email abdullahmetlo@gmail.com directly or message me on LinkedIn.",
        },
        { status: 503 }
      );
    }

    let resendResponse: Response;
    try {
      resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio <portfolio@abdullahmetlo.com>",
          to: "abdullahmetlo@gmail.com",
          reply_to: email.trim(),
          subject: `Portfolio message: ${sanitizedSubject}`,
          text: [
            `Name: ${name.trim()}`,
            `Email: ${email.trim()}`,
            `Subject: ${sanitizedSubject}`,
            "",
            message.trim(),
          ].join("\n"),
        }),
      });
    } catch (error) {
      console.error("Error sending contact message via Resend:", error);
      return NextResponse.json(
        {
          status: 502,
          success: false,
          error: "Bad Gateway",
          message:
            "Your message could not be sent right now. Please email abdullahmetlo@gmail.com directly or message me on LinkedIn.",
        },
        { status: 502 }
      );
    }

    if (!resendResponse.ok) {
      console.error(
        `Resend contact message failed with status ${resendResponse.status}`
      );
      return NextResponse.json(
        {
          status: 502,
          success: false,
          error: "Bad Gateway",
          message:
            "Your message could not be sent right now. Please email abdullahmetlo@gmail.com directly or message me on LinkedIn.",
        },
        { status: 502 }
      );
    }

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
