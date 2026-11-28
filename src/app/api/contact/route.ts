import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, string>;
    const hasValues = Object.values(body).some((v) => typeof v === "string" && v.trim().length > 0);
    if (!hasValues) {
      return NextResponse.json(
        { ok: false, error: "Please fill in the required form fields." },
        { status: 400 },
      );
    }

    const upstream = process.env.CONTACT_API_URL;
    if (upstream) {
      const res = await fetch(upstream, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: `Upstream form endpoint returned ${res.status}` },
          { status: 502 },
        );
      }
      return NextResponse.json({
        ok: true,
        stub: false,
        message: "Thank you! Your request has been submitted.",
      });
    }

    // Stub mode when CONTACT_API_URL is not configured
    return NextResponse.json({
      ok: true,
      stub: true,
      message:
        "Form validated (stub mode). Configure CONTACT_API_URL in .env.local to forward submissions.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }
}
