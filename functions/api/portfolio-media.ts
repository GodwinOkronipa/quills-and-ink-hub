// Cloudflare Pages Function: /api/portfolio-media
// Uploads compressed portfolio images to Cloudflare D1 (or R2 if bound) and serves them cleanly via URL

import { verifyAdminRequest } from './_authHelper';
import { ensurePortfolioTables, localPortfolioStore } from './_portfolioSeed';

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function onRequestGet(context: any) {
  try {
    const url = new URL(context.request.url);
    const id = url.searchParams.get('id');
    if (!id) {
      return new Response('Missing media id', { status: 400 });
    }

    const db = context.env?.ANALYTICS_DB;
    let mimeType = '';
    let base64Data = '';

    if (db) {
      await ensurePortfolioTables(db);
      const row = await db
        .prepare('SELECT mime_type, data_base64 FROM portfolio_media WHERE id = ?')
        .bind(id)
        .first();
      if (row) {
        mimeType = row.mime_type;
        base64Data = row.data_base64;
      }
    } else if (localPortfolioStore.media[id]) {
      mimeType = localPortfolioStore.media[id].mime_type;
      base64Data = localPortfolioStore.media[id].data_base64;
    }

    if (!base64Data) {
      return new Response('Media not found', { status: 404 });
    }

    const bytes = base64ToUint8Array(base64Data);
    return new Response(bytes.buffer as ArrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': mimeType || 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (err: any) {
    return new Response('Media read error: ' + err.message, { status: 500 });
  }
}

export async function onRequestPost(context: any) {
  if (!(await verifyAdminRequest(context.request, context.env))) {
    return new Response(JSON.stringify({ error: 'Unauthorized. Admin authentication required.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await context.request.json();
    const dataUrl = String(body.dataUrl || '').trim();
    const filename = String(body.filename || 'photo.jpg').trim();

    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return new Response(
        JSON.stringify({ error: 'Invalid image payload. Expected compressed JPEG/PNG/WebP data URL.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const mimeType = match[1];
    const base64 = match[2];
    const approxBytes = Math.floor((base64.length * 3) / 4);

    // Stay safely within Cloudflare D1 1MB statement/row limit (~720KB binary max)
    if (approxBytes > 750 * 1024) {
      return new Response(
        JSON.stringify({ error: 'Compressed image exceeds 750 KB safe limit. Please use a smaller image.' }),
        { status: 413, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const id = `img_${Date.now().toString(36)}_${crypto.randomUUID().slice(0, 8)}`;
    const db = context.env?.ANALYTICS_DB;

    if (db) {
      await ensurePortfolioTables(db);
      await db
        .prepare(
          `INSERT INTO portfolio_media (id, filename, mime_type, data_base64, size_bytes)
           VALUES (?, ?, ?, ?, ?)`
        )
        .bind(id, filename, mimeType, base64, approxBytes)
        .run();
    } else {
      localPortfolioStore.media[id] = { mime_type: mimeType, data_base64: base64 };
    }

    const url = `/api/portfolio-media?id=${encodeURIComponent(id)}`;
    return new Response(
      JSON.stringify({
        success: true,
        id,
        url,
        sizeBytes: approxBytes,
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: 'Media upload failed', details: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
