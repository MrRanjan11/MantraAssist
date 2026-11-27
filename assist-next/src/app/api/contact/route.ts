import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  jobTitle?: string;
  practiceName?: string;
  email?: string;
  phone?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() || "";
  const jobTitle = body.jobTitle?.trim() || "";
  const practiceName = body.practiceName?.trim() || "";
  const email = body.email?.trim() || "";
  const phone = body.phone?.trim() || "";

  if (!name || !jobTitle || !practiceName || !EMAIL_RE.test(email) || !phone) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please complete all required fields with valid information.",
      },
      { status: 400 }
    );
  }

  // TODO: Connect to your email/CRM provider (e.g., Gravity Forms webhook, Resend, SendGrid, or HubSpot)
  // using environment variables such as process.env.CONTACT_WEBHOOK_URL or process.env.SMTP_HOST.
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          jobTitle,
          practiceName,
          email,
          phone,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            message: "Unable to forward your request right now. Please try again.",
          },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to connect to the booking service. Please try again.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        "Thank you! Your trial session request has been received. A team member will reach out shortly.",
    },
    { status: 200 }
  );
}
