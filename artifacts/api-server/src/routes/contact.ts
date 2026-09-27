import { ReplitConnectors } from "@replit/connectors-sdk";
import { Router, type IRouter } from "express";
import {
  SubmitContactInquiryBody,
  SubmitContactInquiryResponse,
  type ContactInquiryInput,
} from "@workspace/api-zod";

const router: IRouter = Router();
const recipient = "edunexofficialkne@gmail.com";
const sender = "EduNex enquiries <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function sendContactEmail(input: ContactInquiryInput): Promise<void> {
  const connectors = new ReplitConnectors();
  const response = await connectors.proxy("resend", "/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      from: sender,
      to: [recipient],
      reply_to: input.email,
      subject: `New EduNex enquiry from ${input.name}`,
      text: [
        "New EduNex website enquiry",
        "",
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Phone: ${input.phone}`,
        `Looking for help with: ${input.interest}`,
        `Message: ${input.message || "No additional message provided."}`,
      ].join("\n"),
      html: `
        <h2>New EduNex website enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(input.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(input.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(input.phone)}</p>
        <p><strong>Looking for help with:</strong> ${escapeHtml(input.interest)}</p>
        <p><strong>Message:</strong><br />${escapeHtml(input.message || "No additional message provided.").replaceAll("\n", "<br />")}</p>
      `,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend returned ${response.status}: ${details.slice(0, 300)}`);
  }
}

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactInquiryBody.safeParse(req.body);

  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.flatten().fieldErrors }, "Invalid contact enquiry");
    res.status(400).json({ error: "Please check the enquiry details and try again." });
    return;
  }

  try {
    await sendContactEmail(parsed.data);
    req.log.info("Contact enquiry email sent");
    res.json(SubmitContactInquiryResponse.parse({ message: "Your enquiry has been sent." }));
  } catch (error) {
    req.log.error({ err: error }, "Failed to send contact enquiry email");
    res.status(502).json({
      error: "We couldn't send your enquiry right now. Please email us directly instead.",
    });
  }
});

export default router;