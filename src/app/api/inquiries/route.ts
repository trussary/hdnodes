import { NextResponse } from "next/server";

interface InquiryPayload {
  topic?: string;
  name?: string;
  contact?: string;
  message?: string;
  locale?: string;
}

const EMAIL_OR_PHONE_RE = /^([^\s@]+@[^\s@]+\.[^\s@]+|\+?[0-9][0-9\s\-().]{6,18})$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const name = (body.name ?? "").trim();
    const contact = (body.contact ?? "").trim();
    const message = (body.message ?? "").trim();
    const topic = ["bespoke", "product", "brio"].includes(body.topic ?? "")
      ? body.topic!
      : "bespoke";

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "invalid_name" },
        { status: 400 }
      );
    }

    if (!EMAIL_OR_PHONE_RE.test(contact) || contact.length > 160) {
      return NextResponse.json(
        { ok: false, error: "invalid_contact" },
        { status: 400 }
      );
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { ok: false, error: "message_too_long" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      referenceId: `HDN-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      topic,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "bad_request" },
      { status: 400 }
    );
  }
}
