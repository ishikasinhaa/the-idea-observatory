import { Router } from 'express';
import { z } from 'zod';
import rateLimit from 'express-rate-limit';

const router = Router();

const FALLBACK_EMAIL = 'ishikasinha646@gmail.com';

// Strict rate limiter for contact form submissions (5 requests per 15 mins per IP)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Transmission rate limit exceeded. Please wait 15 minutes before sending another signal.'
  }
});

// Zod validation schema
const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(80, 'Name must be under 80 characters.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(120, 'Email must be under 120 characters.'),
  subject: z
    .string()
    .trim()
    .max(120, 'Subject must be under 120 characters.')
    .optional()
    .default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(3000, 'Message must be under 3000 characters.'),
  _hp: z.string().optional().default('')
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeader(str) {
  return String(str).replace(/[\r\n]+/g, ' ').trim();
}

// POST /api/contact
router.post('/', contactLimiter, async (req, res) => {
  try {
    const parseResult = contactSchema.safeParse(req.body);

    if (!parseResult.success) {
      const errorMsg = parseResult.error.errors[0]?.message || 'Invalid submission fields.';
      return res.status(400).json({
        success: false,
        error: errorMsg
      });
    }

    const { name, email, subject, message, _hp } = parseResult.data;

    // Honeypot trap: reject silently without revealing trap details
    if (_hp && _hp.trim().length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Unable to process submission.'
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || FALLBACK_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'The Idea Observatory <onboarding@resend.dev>';

    if (!apiKey) {
      console.error('[Contact Error]: RESEND_API_KEY is not configured.');
      return res.status(503).json({
        success: false,
        error: `Email delivery is not configured right now. Please email directly at ${FALLBACK_EMAIL}.`
      });
    }

    const timestamp = new Date().toISOString();
    const safeSubject = sanitizeHeader(subject || `New message from ${name}`);
    const emailSubject = `[Portfolio] ${safeSubject}`;

    const textBody = [
      'New portfolio contact submission — The Idea Observatory',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      subject ? `Subject: ${subject}` : null,
      `Submitted: ${timestamp}`,
      '',
      'Message:',
      message
    ]
      .filter((line) => line !== null)
      .join('\n');

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #171B3A; max-width: 600px; line-height: 1.55;">
        <h2 style="margin: 0 0 12px; color: #17254B; font-size: 18px;">New message — The Idea Observatory</h2>
        <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px; font-size: 14px;">
          <tr><td style="padding: 4px 12px 4px 0; color: #59627F; font-weight: 600; width: 90px;">Name</td><td style="padding: 4px 0;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 4px 12px 4px 0; color: #59627F; font-weight: 600;">Email</td><td style="padding: 4px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #2B5B84;">${escapeHtml(email)}</a></td></tr>
          ${subject ? `<tr><td style="padding: 4px 12px 4px 0; color: #59627F; font-weight: 600;">Subject</td><td style="padding: 4px 0;">${escapeHtml(subject)}</td></tr>` : ''}
          <tr><td style="padding: 4px 12px 4px 0; color: #59627F; font-weight: 600;">Submitted</td><td style="padding: 4px 0; color: #59627F;">${escapeHtml(timestamp)}</td></tr>
        </table>
        <div style="padding: 14px 16px; background: #F7F8FC; border-left: 3px solid #7BC8EB; white-space: pre-wrap; font-size: 14px;">${escapeHtml(message)}</div>
      </div>
    `;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: emailSubject,
        text: textBody,
        html: htmlBody
      }),
      signal: AbortSignal.timeout(10000)
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error('[Resend Error]:', resendResponse.status, errorText);
      return res.status(502).json({
        success: false,
        error: `Unable to deliver your message right now. Please email directly at ${FALLBACK_EMAIL}.`
      });
    }

    const result = await resendResponse.json();
    console.log(`[Signal Delivered] id=${result.id || 'unknown'} (${timestamp})`);

    return res.status(200).json({
      success: true,
      message: 'Your message has been delivered. Thank you for reaching out — I will get back to you soon.',
      timestamp
    });
  } catch (err) {
    console.error('[Contact Error]:', err.message);
    return res.status(500).json({
      success: false,
      error: `An internal server error occurred. Please email directly at ${FALLBACK_EMAIL}.`
    });
  }
});

export default router;
