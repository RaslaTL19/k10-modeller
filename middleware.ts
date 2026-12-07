// Vercel Routing Middleware: HTTP Basic Auth in front of every path.
// The only secret is the env var NOTES_ACCESS_CODE (the Basic Auth password).
// The username is ignored. Fail-closed: no env var => every request is 401.

export const config = { runtime: 'edge' }; // no matcher: runs on every path

const HARDENING: Record<string, string> = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'private, no-store',
};

function unauthorized(): Response {
  return new Response('Unauthorized\n', {
    status: 401,
    headers: {
      ...HARDENING,
      'Content-Type': 'text/plain; charset=utf-8',
      'WWW-Authenticate': 'Basic realm="Restricted", charset="UTF-8"',
    },
  });
}

async function sha256(text: string): Promise<Uint8Array> {
  const data = new TextEncoder().encode(text);
  return new Uint8Array(await crypto.subtle.digest('SHA-256', data));
}

// Constant-time comparison: both sides are hashed to 32 bytes first, so
// neither the length nor the content of the expected value leaks via timing.
async function safeEqual(a: string, b: string): Promise<boolean> {
  const [ha, hb] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha[i] ^ hb[i];
  return diff === 0;
}

function passwordFrom(request: Request): string | null {
  const header = request.headers.get('authorization') ?? '';
  const match = /^Basic\s+([A-Za-z0-9+/=]+)\s*$/i.exec(header);
  if (!match) return null;
  const bytes = Uint8Array.from(atob(match[1]), (c) => c.charCodeAt(0));
  const decoded = new TextDecoder().decode(bytes);
  const colon = decoded.indexOf(':');
  if (colon === -1) return null;
  return decoded.slice(colon + 1); // username (before the colon) is ignored
}

export default async function middleware(request: Request): Promise<Response> {
  try {
    const expected = process.env.NOTES_ACCESS_CODE ?? '';
    if (expected === '') return unauthorized();

    const given = passwordFrom(request);
    if (given === null || !(await safeEqual(given, expected))) {
      return unauthorized();
    }

    // Authorized: continue to the static file (or the 404), with the
    // hardening headers applied to whatever is served.
    return new Response(null, {
      headers: { ...HARDENING, 'x-middleware-next': '1' },
    });
  } catch {
    return unauthorized();
  }
}
