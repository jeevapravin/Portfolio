interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const body = (req.body && typeof req.body === "object" ? req.body : {}) as ContactPayload;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required contact payload fields." });
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (!resendKey) {
    return res.status(200).json({
      success: false,
      fallback: true,
      message: "RESEND_API_KEY environment variable is not configured. Redirecting to your email client.",
    });
  }

  try {
    const rawSubject = subject || "Portfolio Inquiry";
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "JP Portfolio <onboarding@resend.dev>",
        to: "jeevapravinhere@gmail.com",
        reply_to: email,
        subject: `[PORTFOLIO] ${rawSubject}`,
        html: `
          <div style="font-family: sans-serif; padding: 24px; background-color: #0c0c0e; color: #f4f4f5; border: 1px solid #27272a; border-radius: 6px; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #22d3ee; border-bottom: 1px solid #27272a; padding-bottom: 12px; margin-top: 0; font-family: monospace;">NEW PORTFOLIO MESSAGE</h2>
            <p style="margin: 16px 0;"><strong>Sender Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 16px 0;"><strong>Sender Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #22d3ee; text-decoration: none;">${escapeHtml(email)}</a></p>
            <p style="margin: 16px 0;"><strong>Subject:</strong> ${escapeHtml(rawSubject)}</p>
            <div style="margin-top: 24px; padding: 16px; background-color: #050506; border-left: 3px solid #22d3ee; font-family: monospace; border-radius: 4px;">
              <p style="margin: 0; white-space: pre-wrap; color: #e4e4e7; line-height: 1.6;">${escapeHtml(message)}</p>
            </div>
          </div>
        `,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      return res.json({ success: true, fallback: false, data });
    }

    const errText = await response.text().catch(() => "");
    console.error("Resend API Error details:", response.status, errText);
    return res.status(502).json({
      success: false,
      error: "Mailing service reported transmission failure.",
    });
  } catch (error) {
    console.error("Mailing Route Error:", error);
    return res.status(500).json({
      success: false,
      error: "Error contacting external mailing gateway service.",
    });
  }
}
