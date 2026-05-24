exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return { statusCode: 400, body: "Invalid JSON" };
  }

  const { firstName, lastName, email, city, membership } = body;

  // ──────────────────────────────────────────────
  // 🔑 ADD YOUR CONFIG HERE
  const RESEND_API_KEY = process.env.RESEND_API_KEY || "YOUR_RESEND_API_KEY";
  const ADMIN_EMAIL    = process.env.ADMIN_EMAIL    || "YOUR_EMAIL@example.com";
  const FROM_EMAIL     = process.env.FROM_EMAIL     || "noreply@yourdomain.com"; // must be verified in Resend
  // ──────────────────────────────────────────────

  const emailBody = {
    from: `Run for Coffee <${FROM_EMAIL}>`,
    to:   [ADMIN_EMAIL],
    subject: `☕ New Member: ${firstName} ${lastName} joined Run for Coffee!`,
    html: `
      <div style="font-family:'Helvetica Neue',sans-serif;background:#0E0E0E;color:#FAFAF8;padding:2rem;border-radius:8px;max-width:520px;margin:auto;">
        <div style="font-size:1.8rem;font-weight:700;letter-spacing:0.05em;margin-bottom:0.25rem;">
          Run<span style="color:#F4721E;">&</span>Coffee
        </div>
        <div style="font-size:0.75rem;letter-spacing:0.2em;text-transform:uppercase;color:#888;margin-bottom:1.5rem;">New Member Alert</div>

        <div style="background:#1A1A1A;border:1px solid rgba(244,114,30,0.2);border-radius:6px;padding:1.5rem;margin-bottom:1.5rem;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:0.5rem 0;color:#888;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.1em;width:40%;">Name</td>
                <td style="padding:0.5rem 0;font-weight:500;">${firstName} ${lastName}</td></tr>
            <tr><td style="padding:0.5rem 0;color:#888;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.1em;">Email</td>
                <td style="padding:0.5rem 0;"><a href="mailto:${email}" style="color:#38B6D8;text-decoration:none;">${email}</a></td></tr>
            <tr><td style="padding:0.5rem 0;color:#888;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.1em;">Location</td>
                <td style="padding:0.5rem 0;">${city || "—"}</td></tr>
            <tr><td style="padding:0.5rem 0;color:#888;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.1em;">Plan</td>
                <td style="padding:0.5rem 0;"><span style="background:#F4721E;color:#0E0E0E;padding:2px 10px;border-radius:2px;font-size:0.8rem;font-weight:600;">${membership || "Pacer (Free)"}</span></td></tr>
          </table>
        </div>

        <div style="font-size:0.78rem;color:#555;text-align:center;">
          Run for Coffee Club · Galle, Sri Lanka ☕
        </div>
      </div>
    `,
  };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify(emailBody),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend error:", err);
      return { statusCode: 500, body: "Email send failed" };
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    console.error("Function error:", err);
    return { statusCode: 500, body: "Internal error" };
  }
};
