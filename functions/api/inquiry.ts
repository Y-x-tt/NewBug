interface Env {
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  TURNSTILE_SECRET_KEY?: string;
  INQUIRIES_KV?: {
    put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  };
}

interface InquiryPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  country?: unknown;
  service?: unknown;
  projectType?: unknown;
  budget?: unknown;
  currency?: unknown;
  description?: unknown;
  deadline?: unknown;
  requirements?: unknown;
  website?: unknown; // honeypot
  turnstileToken?: unknown;
}

const MAX_BODY_BYTES = 32 * 1024; // 32 KB strict request limit

const json = (body: Record<string, unknown>, status = 200, extraHeaders?: Record<string, string>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(extraHeaders ?? {}),
    },
  });

const sanitize = (value: unknown, maxLen: number): string => {
  if (typeof value !== 'string') return '';
  let cleaned = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if ((code >= 32 && code !== 127) || code === 9 || code === 10 || code === 13) {
      cleaned += value[i];
    }
  }
  return cleaned.trim().slice(0, maxLen);
};

export async function onRequestGet(): Promise<Response> {
  return json({ ok: false, error: 'Method not allowed. Use POST.' }, 405, { Allow: 'POST' });
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, {
    status: 405,
    headers: {
      Allow: 'POST',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  // Guard against oversized payloads before reading/parsing JSON
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Request payload is too large.' }, 413);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return json({ ok: false, error: 'Unable to read request body.' }, 400);
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Request payload is too large.' }, 413);
  }

  let raw: InquiryPayload;
  try {
    raw = JSON.parse(rawText) as InquiryPayload;
  } catch {
    return json({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return json({ ok: false, error: 'Invalid request payload.' }, 400);
  }

  // Honeypot spam trap — silently drop bots without leaking signal
  const honeypot = sanitize(raw.website, 200);
  if (honeypot.length > 0) {
    return json({ ok: true, referenceId: 'NB-FILTERED', submittedAt: new Date().toISOString() }, 200);
  }

  // Optional Turnstile verification if secret is configured
  if (env.TURNSTILE_SECRET_KEY) {
    const token = sanitize(raw.turnstileToken, 2048);
    if (!token) {
      return json({ ok: false, error: 'Security verification required.' }, 400);
    }
    try {
      const remoteIp = request.headers.get('CF-Connecting-IP') || '';
      const params = new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
      });
      if (remoteIp) params.set('remoteip', remoteIp);

      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params,
      });
      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return json({ ok: false, error: 'Security verification failed.' }, 403);
      }
    } catch {
      return json({ ok: false, error: 'Security verification service unavailable.' }, 502);
    }
  }

  const name = sanitize(raw.name, 120);
  const email = sanitize(raw.email, 180);
  const phone = sanitize(raw.phone, 40);
  const country = sanitize(raw.country, 80);
  const service = sanitize(raw.service, 80);
  const projectType = sanitize(raw.projectType, 80);
  const budget = sanitize(raw.budget, 120);
  const currency = ['EGP', 'SAR', 'USD'].includes(String(raw.currency)) ? String(raw.currency) : 'EGP';
  const description = sanitize(raw.description, 4000);
  const deadline = sanitize(raw.deadline, 120);
  const requirements = sanitize(raw.requirements, 1500);

  if (name.length < 2) {
    return json({ ok: false, error: 'Name is required.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Valid email is required.' }, 400);
  }
  if (phone.length < 7) {
    return json({ ok: false, error: 'Valid phone or WhatsApp number is required.' }, 400);
  }
  if (description.length < 15) {
    return json({ ok: false, error: 'Project description must be at least 15 characters.' }, 400);
  }

  const submittedAt = new Date().toISOString();
  const referenceId = `NB-${Date.now().toString(36).toUpperCase()}`;
  const record = {
    referenceId,
    submittedAt,
    name,
    email,
    phone,
    country,
    service,
    projectType,
    budget,
    currency,
    deadline,
    description,
    requirements,
  };

  const hasResend = Boolean(env.RESEND_API_KEY && env.INQUIRY_TO_EMAIL && env.INQUIRY_FROM_EMAIL);
  const hasTelegram = Boolean(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID);
  const hasKv = Boolean(env.INQUIRIES_KV);

  // Honest guard: never report success if no delivery or storage destination is configured
  if (!hasResend && !hasTelegram && !hasKv) {
    return json(
      {
        ok: false,
        code: 'NOT_CONFIGURED',
        error: 'Inquiry delivery channels are not configured yet on this deployment.',
      },
      503
    );
  }

  const summary = [
    `NewBug Inquiry (${referenceId})`,
    `Submitted: ${submittedAt}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone/WhatsApp: ${phone}`,
    `Country: ${country}`,
    `Service: ${service} (${projectType})`,
    `Budget: ${budget || 'Not specified'} [${currency}]`,
    `Deadline: ${deadline || 'Flexible'}`,
    `Description:\n${description}`,
    requirements ? `Additional:\n${requirements}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const deliveries: Promise<boolean>[] = [];
  const channelNames: Array<'kv' | 'email' | 'telegram'> = [];

  if (hasKv && env.INQUIRIES_KV) {
    channelNames.push('kv');
    deliveries.push(
      env.INQUIRIES_KV.put(`inquiry:${referenceId}`, JSON.stringify(record), {
        expirationTtl: 60 * 60 * 24 * 180,
      })
        .then(() => true)
        .catch(() => false)
    );
  }

  if (hasResend) {
    channelNames.push('email');
    deliveries.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.INQUIRY_FROM_EMAIL,
          to: [env.INQUIRY_TO_EMAIL],
          reply_to: email,
          subject: `[NewBug ${referenceId}] ${service} — ${name}`,
          text: summary,
        }),
      })
        .then((res) => res.ok)
        .catch(() => false)
    );
  }

  if (hasTelegram) {
    channelNames.push('telegram');
    deliveries.push(
      fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: summary,
        }),
      })
        .then((res) => res.ok)
        .catch(() => false)
    );
  }

  const results = await Promise.allSettled(deliveries);
  const channels = { kv: false, email: false, telegram: false };
  results.forEach((r, idx) => {
    if (r.status === 'fulfilled' && r.value === true) {
      channels[channelNames[idx]] = true;
    }
  });
  const anySucceeded = channels.kv || channels.email || channels.telegram;

  if (!anySucceeded) {
    return json(
      { ok: false, error: 'Failed to deliver inquiry through configured destinations.' },
      502
    );
  }

  return json({ ok: true, referenceId, submittedAt, channels }, 200);
}
