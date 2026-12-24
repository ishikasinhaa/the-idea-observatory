import { Router } from 'express';
import { z } from 'zod';
import rateLimit from 'express-rate-limit';

const router = Router();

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

// POST /api/contact
router.post('/', contactLimiter, (req, res) => {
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

    // Log received transmission securely (no credentials/stack exposure)
    console.log(`[Signal Received] From: ${name} <${email}> (${new Date().toISOString()})`);
    if (subject) console.log(`[Subject]: ${subject}`);
    console.log(`[Payload Length]: ${message.length} chars`);

    return res.status(200).json({
      success: true,
      message: 'Your message was received by The Idea Observatory server. Thank you for reaching out.',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('[Contact Error]:', err.message);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred. Please email directly at ishikasinha646@gmail.com.'
    });
  }
});

export default router;
