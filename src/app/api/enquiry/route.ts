import { NextRequest, NextResponse } from "next/server";
import { sendEnquiryEmail } from "@/lib/email";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRequestLog = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipRequestLog.get(ip) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequestLog.set(ip, recent);
  return false;
}

function cleanText(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function countDigits(phone: string): number {
  return phone.replace(/\D/g, "").length;
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Unsupported content type." },
        { status: 415 }
      );
    }

    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many enquiry requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot spam protection: bots often fill hidden fields like "website"
    if (cleanText(body.website, 200)) {
      return NextResponse.json(
        { error: "Invalid submission detected." },
        { status: 400 }
      );
    }

    const enquiryType = cleanText(body.enquiryType, 100);
    const name = cleanText(body.name, 150);
    const email = cleanText(body.email, 200);
    const phone = cleanText(body.phone, 40);
    const company = cleanText(body.company, 150);
    const serviceOrProduct = cleanText(body.serviceOrProduct, 200);
    const message = cleanText(body.message, 3000);
    const pageUrl = cleanText(body.pageUrl, 500);

    if (!enquiryType) {
      return NextResponse.json(
        { error: "Enquiry type is required." },
        { status: 400 }
      );
    }

    if (email && !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const lowerType = enquiryType.toLowerCase();

    if (lowerType.includes("newsletter")) {
      if (!email || !isValidEmail(email)) {
        return NextResponse.json(
          { error: "Please enter a valid email address." },
          { status: 400 }
        );
      }
    } else if (lowerType.includes("booking")) {
      if (!name || countDigits(phone) < 10) {
        return NextResponse.json(
          { error: "Please enter your full name and a valid 10-digit mobile number." },
          { status: 400 }
        );
      }
    } else {
      if (!name || countDigits(phone) < 10 || !message) {
        return NextResponse.json(
          { error: "Please enter your name, a 10-digit phone number, and your message." },
          { status: 400 }
        );
      }
    }

    const additionalFields: Record<string, string> = {};
    if (body.additionalFields && typeof body.additionalFields === "object") {
      for (const [key, val] of Object.entries(
        body.additionalFields as Record<string, unknown>
      )) {
        const cleanKey = cleanText(key, 80);
        const cleanVal = cleanText(val, 500);
        if (cleanKey && cleanVal) {
          additionalFields[cleanKey] = cleanVal;
        }
      }
    }

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "medium",
    });

    await sendEnquiryEmail({
      enquiryType,
      name,
      email,
      phone,
      company,
      serviceOrProduct,
      message,
      pageUrl,
      submittedAt: `${submittedAt} (IST)`,
      additionalFields,
    });

    return NextResponse.json(
      { success: true, message: "Your enquiry has been sent successfully." },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error && err.message.includes("not configured")
        ? "Email notification service is not configured yet. Please contact us via phone or WhatsApp."
        : "Unable to send your enquiry right now. Please try again later or contact us via WhatsApp.";

    console.error("Enquiry email delivery failed:", err instanceof Error ? err.message : "Unknown error");

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
