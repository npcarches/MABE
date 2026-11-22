// Cloudflare Worker for the one dynamic route, POST /api/contact. The static site in out/ is served
// by Cloudflare itself (see wrangler.jsonc: run_worker_first only sends /api/* here).
// The contact form posts here and the Worker emails the request to MABE through Resend.
// Secret: RESEND_API_KEY (wrangler secret put RESEND_API_KEY, or .dev.vars for local runs).

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  /** Inbox that receives requests. */
  CONTACT_TO: string;
  /** Sender shown to the inbox. Must be on a domain verified in Resend (or onboarding@resend.dev while testing). */
  CONTACT_FROM: string;
}

const LIMITS = { name: 100, phone: 30, brand: 120, qty: 20, date: 20, message: 3000 } as const;
const SERVICES: Record<string, string> = { look: "Chụp lookbook", cat: "Chụp catalog sản phẩm", other: "Khác hoặc chưa rõ" };
const PHONE = /^[0-9+().\s-]{6,30}$/;

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers } });

/** Trimmed string field, or null when it is missing, not a string or over its limit. */
function field(data: Record<string, unknown>, key: keyof typeof LIMITS): string | null {
  const v = data[key];
  if (v === undefined || v === null || v === "") return "";
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s.length <= LIMITS[key] ? s : null;
}

const handler = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== "/api/contact") return env.ASSETS.fetch(request);

    if (request.method !== "POST") return json({ ok: false, error: "method" }, 405, { Allow: "POST" });

    // Only accept posts from this site's own pages.
    const origin = request.headers.get("Origin");
    if (origin && new URL(origin).host !== url.host) return json({ ok: false, error: "origin" }, 403);

    let data: Record<string, unknown>;
    try {
      const parsed: unknown = await request.json();
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("shape");
      data = parsed as Record<string, unknown>;
    } catch {
      return json({ ok: false, error: "body" }, 400);
    }

    // Hidden field that only bots fill in: pretend it worked, send nothing.
    if (typeof data.website === "string" && data.website.trim() !== "") return json({ ok: true });

    const name = field(data, "name");
    const phone = field(data, "phone");
    const brand = field(data, "brand");
    const qty = field(data, "qty");
    const date = field(data, "date");
    const message = field(data, "message");
    if (!name || !phone || !PHONE.test(phone) || brand === null || qty === null || date === null || message === null) {
      return json({ ok: false, error: "invalid" }, 422);
    }
    const service = SERVICES[String(data.service)] ?? SERVICES.other;

    if (!env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return json({ ok: false, error: "config" }, 500);
    }

    const rows: [string, string][] = [
      ["Họ tên", name],
      ["Số điện thoại hoặc Zalo", phone],
      ["Thương hiệu", brand],
      ["Dịch vụ", service],
      ["Số lượng", qty],
      ["Ngày dự kiến chụp", date],
      ["Ghi chú", message],
    ];
    const text = ["Yêu cầu chụp mới từ website MABE.", "", ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [env.CONTACT_TO],
        // No line breaks allowed in a subject.
        subject: `Yêu cầu chụp mới: ${name.replace(/\s+/g, " ")}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error("Resend rejected the email", res.status, await res.text());
      return json({ ok: false, error: "send" }, 502);
    }
    return json({ ok: true });
  },
};

export default handler;
