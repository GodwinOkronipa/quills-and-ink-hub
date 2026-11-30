// Shared Admin Authentication Helper for Cloudflare Pages Functions

const DEFAULT_PASSKEY_HASH =
  'a1dafc42b311330ed7b4ec9312714430d4ce694a2821422a058d7bcb541fccc2';

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function getExpectedHash(env: any): string {
  return (env?.ADMIN_PASSKEY_HASH || DEFAULT_PASSKEY_HASH).toLowerCase();
}

export async function createSignedToken(env: any, expiresAt: number): Promise<string> {
  const secret = getExpectedHash(env);
  const sig = await sha256Hex(`quills_token:${expiresAt}:${secret}`);
  return `quills.${expiresAt}.${sig}`;
}

export async function verifyAdminRequest(request: Request, env: any): Promise<boolean> {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  if (!token) return false;

  const expectedHash = getExpectedHash(env);

  // 1. Direct passkey or passkey hash match (supports offline/dev fallback)
  if (token === 'William123' || token.toLowerCase() === expectedHash) {
    return true;
  }

  // 2. Verify signed token issued by /api/auth
  if (token.startsWith('quills.')) {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    const expiresAt = Number(parts[1]);
    const sig = parts[2];
    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;
    const expectedSig = await sha256Hex(`quills_token:${expiresAt}:${expectedHash}`);
    return sig === expectedSig;
  }

  return false;
}
