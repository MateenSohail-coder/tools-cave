import { NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_MESSAGE_LENGTH = 3000;
const DEFAULT_FROM = "ToolsCave <onboarding@resend.dev>";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  const { subject, message } = await req
    .json()
    .catch(() => ({})) as { subject?: unknown; message?: unknown };

  if (!isNonEmptyString(subject) || !isNonEmptyString(message)) {
    return NextResponse.json(
      { success: false, error: "Subject and message are required." },
      { status: 400 },
    );
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { success: false, error: "Message is too long." },
      { status: 400 },
    );
  }

  const apiKey = "re_2rxT8kYw_HgeX23US3PazBQmyS5XiovjP";
  const to = "am.coders.web@gmail.com";

  if (!apiKey || !to) {
    return NextResponse.json(
      { success: false, error: "Resend is not configured on the server." },
      { status: 500 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? DEFAULT_FROM,
      to: [to],
      subject,
      html: `<div style="font-family: sans-serif; padding: 20px; line-height: 1.6; color: #1f2937;">${escapeHtml(
        message,
      )
        .split("\n")
        .map((line) => `<p style="margin: 0 0 8px;">${line}</p>`)
        .join("")}</div>`,
    });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
    }
    if (!data?.id) {
      return NextResponse.json(
        { success: false, error: "Resend did not confirm the email was sent." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, message: "Email sent successfully!" }, { status: 200 });
  } catch (error: unknown) {
    const messageText = error instanceof Error ? error.message : "Unknown Resend error.";
    return NextResponse.json({ success: false, error: messageText }, { status: 500 });
  }
}
