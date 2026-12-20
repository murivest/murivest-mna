import { NextResponse } from "next/server";

export const runtime = "nodejs";

/** Receives the engage form: JSON (validated fetch) or native POST fallback.
 *  No CRM behind it in this build: the payload is logged server-side and the
 *  visitor is returned to a confirmation state. Honeypot submissions and
 *  oversized payloads are dropped. */
export async function POST(request: Request) {
  const type = request.headers.get("content-type") ?? "";

  try {
    if (type.includes("application/json")) {
      const body = (await request.json()) as Record<string, unknown>;
      const fields: Record<string, string> = {};
      for (const [key, value] of Object.entries(body)) {
        if (typeof value === "string") fields[key] = value.slice(0, 4000);
      }
      if (fields.website) {
        // honeypot filled: almost certainly a bot; acknowledge quietly
        return NextResponse.json({ ok: true });
      }
      console.log("[contact] inbound enquiry:", JSON.stringify(fields));
      return NextResponse.json({ ok: true });
    }

    const form = await request.formData();
    const fields: Record<string, string> = {};
    for (const [key, value] of form.entries()) {
      if (typeof value === "string") fields[key] = value.slice(0, 4000);
    }
    if (!fields.website) {
      console.log("[contact] inbound enquiry (native):", JSON.stringify(fields));
    }
  } catch {
    console.log("[contact] malformed submission");
  }
  return NextResponse.redirect(new URL("/contact?sent=1", request.url), 303);
}
