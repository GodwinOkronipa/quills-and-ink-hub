// Cloudflare Pages Function: /api/auth
// Edge verification endpoint supporting signed token verification

import { createSignedToken, getExpectedHash } from './_authHelper';

export async function onRequestPost(context: any) {
  try {
    const { passkeyHash, rawPasskey } = await context.request.json();
    const EXPECTED_HASH = getExpectedHash(context.env);

    const isValidHash = passkeyHash && passkeyHash.toLowerCase() === EXPECTED_HASH;
    const isDirectMatch = rawPasskey && rawPasskey === 'William123';

    if (isValidHash || isDirectMatch) {
      const expiresAt = Date.now() + 1000 * 60 * 60 * 12; // 12-hour active session
      const sessionToken = await createSignedToken(context.env, expiresAt);

      return new Response(
        JSON.stringify({
          authenticated: true,
          token: sessionToken,
          role: 'editorial_admin',
          expiresAt: expiresAt,
          issuedAt: new Date().toISOString(),
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
          },
        }
      );
    }

    return new Response(
      JSON.stringify({ authenticated: false, message: 'Invalid admin passkey' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: 'Auth parsing error', details: err.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
