import type { IncomingMessage, ServerResponse } from 'http';

export type ContactRequest = IncomingMessage & { body?: unknown };

// In-memory rate limiting map: ip -> { count: number, resetAt: number }
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_BODY_BYTES = 50 * 1024; // 50 KB

const SERVICE_LABELS: Record<string, string> = {
  'ai-automation': 'AI Automation',
  'product-development': 'Product Development',
  'devops-cloud': 'DevOps & Cloud',
  'custom-software': 'Custom Software',
  'not-sure': 'Not Sure Yet',
};

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function stripNewlines(str: string): string {
  return str.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sendJson(res: ServerResponse, statusCode: number, payload: Record<string, unknown>): void {
  if (res.writableEnded) return;
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
  honeypot?: string;
  pageUrl?: string;
}

export function validateSubmission(data: unknown): {
  valid: boolean;
  error?: string;
  cleanData?: ContactSubmissionPayload;
} {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Invalid JSON request payload' };
  }

  const record = data as Record<string, unknown>;

  const honeypot =
    typeof record.honeypot === 'string'
      ? record.honeypot.trim()
      : typeof record.website_hp === 'string'
        ? record.website_hp.trim()
        : '';
  if (honeypot) {
    return { valid: false, error: 'HONEYPOT_TRIGGERED' };
  }

  if (typeof record.name !== 'string' || !record.name.trim()) {
    return { valid: false, error: 'Full name is required' };
  }
  const name = stripNewlines(record.name.trim());
  if (name.length > 100) {
    return { valid: false, error: 'Full name exceeds 100 characters' };
  }

  if (typeof record.email !== 'string' || !record.email.trim()) {
    return { valid: false, error: 'Work email is required' };
  }
  const email = stripNewlines(record.email.trim());
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { valid: false, error: 'Please enter a valid work email address' };
  }

  const company =
    typeof record.company === 'string' ? stripNewlines(record.company.trim()).slice(0, 100) : '';
  const phone =
    typeof record.phone === 'string' ? stripNewlines(record.phone.trim()).slice(0, 50) : '';

  const validServices = [
    'ai-automation',
    'product-development',
    'devops-cloud',
    'custom-software',
    'not-sure',
  ];
  let service = 'ai-automation';
  if (typeof record.service === 'string' && validServices.includes(record.service.trim().toLowerCase())) {
    service = record.service.trim().toLowerCase();
  }

  if (typeof record.message !== 'string') {
    return { valid: false, error: 'Message is required' };
  }
  const message = record.message.trim();
  if (message.length < 20) {
    return { valid: false, error: 'Message must be at least 20 characters' };
  }
  if (message.length > 2000) {
    return { valid: false, error: 'Message cannot exceed 2000 characters' };
  }

  const pageUrl =
    typeof record.pageUrl === 'string'
      ? stripNewlines(record.pageUrl.trim()).slice(0, 500)
      : 'https://www.aeitch.com/contact';

  return {
    valid: true,
    cleanData: { name, email, company, phone, service, message, pageUrl },
  };
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].trim();
  }
  return req.socket?.remoteAddress || '127.0.0.1';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  entry.count += 1;
  return true;
}

class PayloadTooLargeError extends Error {
  constructor() {
    super('Payload too large');
    this.name = 'PayloadTooLargeError';
  }
}

async function readRequestBody(req: ContactRequest): Promise<unknown> {
  // Vercel pre-parses req.body before invoking the handler
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return req.body.trim() ? JSON.parse(req.body) : {};
    }
    if (Buffer.isBuffer(req.body)) {
      const text = req.body.toString('utf-8');
      return text.trim() ? JSON.parse(text) : {};
    }
    return req.body;
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let bodyBytes = 0;

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      bodyBytes += buf.length;
      if (bodyBytes > MAX_BODY_BYTES) {
        req.destroy();
        reject(new PayloadTooLargeError());
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8').trim();
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });

    req.on('error', (err) => reject(err));
  });
}

async function sendContactEmail(
  payload: ContactSubmissionPayload
): Promise<{ success: boolean; statusCode?: number; error?: string }> {
  const recipientsEnv = process.env.CONTACT_RECIPIENTS || 'haseeb@aeitch.com,umer.khan@parkkaro.pk';
  const recipients = recipientsEnv
    .split(',')
    .map((r) => r.trim())
    .filter((r) => r.length > 0);

  const fromAddress = process.env.CONTACT_FROM || 'AEITCH Website <no-reply@aeitch.com>';
  const serviceLabel = SERVICE_LABELS[payload.service] || payload.service;
  const subject = `New AEITCH query: ${serviceLabel} — ${payload.name}`;

  const submissionTime =
    new Date().toLocaleString('en-US', {
      timeZone: 'UTC',
      dateStyle: 'full',
      timeStyle: 'medium',
    }) + ' (UTC)';

  const plainText = `
NEW QUERY RECEIVED VIA AEITCH WEBSITE
======================================

Name: ${payload.name}
Email: ${payload.email}
Company: ${payload.company || 'Not provided'}
Phone: ${payload.phone || 'Not provided'}
Selected Service: ${serviceLabel}
Submitted At: ${submissionTime}
Page URL: ${payload.pageUrl}

PROJECT DESCRIPTION:
--------------------
${payload.message}

Reply-To: ${payload.email}
======================================
`;

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 24px; background-color: #050505; color: #fafafa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #0b0b0c; border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; overflow: hidden;">
    <tr>
      <td style="padding: 24px 32px; background-color: #121214; border-bottom: 1px solid rgba(255,255,255,0.08);">
        <table width="100%">
          <tr>
            <td>
              <span style="font-size: 18px; font-weight: 700; letter-spacing: -0.5px; color: #ffffff;">AEITCH</span>
              <span style="font-size: 12px; margin-left: 8px; color: #FFC247; text-transform: uppercase; font-family: monospace;">New Query</span>
            </td>
            <td align="right">
              <span style="font-size: 12px; color: #85858c;">${escapeHtml(submissionTime)}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding: 32px;">
        <h2 style="margin: 0 0 20px; font-size: 22px; font-weight: 500; color: #ffffff;">
          ${escapeHtml(payload.name)} sent an inquiry
        </h2>
        <table width="100%" cellpadding="8" cellspacing="0" style="margin-bottom: 24px; background-color: #121214; border-radius: 12px; border: 1px solid rgba(255,255,255,0.06);">
          <tr>
            <td width="130" style="color: #a1a1aa; font-size: 13px;">Selected Service:</td>
            <td style="color: #FFC247; font-weight: 600; font-size: 13px;">${escapeHtml(serviceLabel)}</td>
          </tr>
          <tr>
            <td style="color: #a1a1aa; font-size: 13px;">Email:</td>
            <td style="color: #fafafa; font-size: 13px;"><a href="mailto:${escapeHtml(payload.email)}" style="color: #5EEAD4; text-decoration: none;">${escapeHtml(payload.email)}</a></td>
          </tr>
          <tr>
            <td style="color: #a1a1aa; font-size: 13px;">Company:</td>
            <td style="color: #fafafa; font-size: 13px;">${escapeHtml(payload.company || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="color: #a1a1aa; font-size: 13px;">Phone:</td>
            <td style="color: #fafafa; font-size: 13px;">${escapeHtml(payload.phone || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="color: #a1a1aa; font-size: 13px;">Page Source:</td>
            <td style="color: #85858c; font-size: 12px;">${escapeHtml(payload.pageUrl || '')}</td>
          </tr>
        </table>
        <div style="margin-top: 24px;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #85858c; margin-bottom: 8px;">Project Details:</div>
          <div style="padding: 20px; background-color: #121214; border-radius: 12px; border: 1px solid rgba(255,255,255,0.06); color: #fafafa; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(payload.message)}</div>
        </div>
        <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.08); text-align: center;">
          <a href="mailto:${escapeHtml(payload.email)}?subject=Re:%20${encodeURIComponent(subject)}" style="display: inline-block; padding: 12px 28px; background-color: #FFC247; color: #1a1203; text-decoration: none; border-radius: 9999px; font-weight: 600; font-size: 13px;">
            Reply to ${escapeHtml(payload.name)}
          </a>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    if (process.env.VERCEL || process.env.VERCEL_ENV) {
      console.error('[AEITCH Contact] Missing RESEND_API_KEY in Vercel environment.');
      return {
        success: false,
        statusCode: 503,
        error:
          'Contact email delivery is not configured on the server yet (missing RESEND_API_KEY). Please email hello@aeitch.com or call us directly.',
      };
    }

    console.log(
      `[AEITCH Contact] [DEV/SANDBOX MODE] Submission validated from "${payload.name}" <${payload.email}> for "${serviceLabel}". Recipients: ${recipients.join(', ')}`
    );
    return { success: true };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: recipients,
        reply_to: payload.email,
        subject,
        text: plainText,
        html: htmlContent,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[AEITCH Contact] Resend API error (${response.status}):`, errorText);
      return {
        success: false,
        statusCode: 502,
        error: 'Unable to dispatch email notification right now. Please try again or email hello@aeitch.com.',
      };
    }

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[AEITCH Contact] Resend fetch exception:', msg);
    return {
      success: false,
      statusCode: 502,
      error: 'Unable to reach email service. Please try again or email hello@aeitch.com.',
    };
  }
}

export async function handleContactRequest(req: ContactRequest, res: ServerResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
    return;
  }

  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp)) {
    sendJson(res, 429, {
      ok: false,
      error: 'Too many requests. Please wait 10 minutes before submitting again.',
    });
    return;
  }

  let parsedBody: unknown;
  try {
    parsedBody = await readRequestBody(req);
  } catch (err) {
    if (err instanceof PayloadTooLargeError) {
      sendJson(res, 413, { ok: false, error: 'Payload too large' });
      return;
    }
    sendJson(res, 400, { ok: false, error: 'Invalid JSON request format' });
    return;
  }

  const validation = validateSubmission(parsedBody);
  if (!validation.valid) {
    if (validation.error === 'HONEYPOT_TRIGGERED') {
      sendJson(res, 200, { ok: true });
      return;
    }
    sendJson(res, 400, { ok: false, error: validation.error || 'Invalid form data' });
    return;
  }

  const sendResult = await sendContactEmail(validation.cleanData!);
  if (sendResult.success) {
    sendJson(res, 200, { ok: true });
    return;
  }

  sendJson(res, sendResult.statusCode || 500, {
    ok: false,
    error: sendResult.error || 'Failed to deliver email. Please try again or contact us directly.',
  });
}

export default async function handler(req: ContactRequest, res: ServerResponse): Promise<void> {
  try {
    await handleContactRequest(req, res);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[AEITCH Contact] Unhandled handler error:', msg);
    sendJson(res, 500, {
      ok: false,
      error: 'Internal server error. Please email hello@aeitch.com or call us directly.',
    });
  }
}
