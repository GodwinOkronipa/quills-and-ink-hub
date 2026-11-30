// Cloudflare Pages Function: /api/portfolio
// Full CRUD API for Portfolio items, Upcoming Memorials, Home Stream toggles, Live Stream & Social Links

import { verifyAdminRequest } from './_authHelper';
import {
  ensurePortfolioTables,
  isItemEffectivelyUpcoming,
  localPortfolioStore,
  type PortfolioRecord,
} from './_portfolioSeed';

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  'Access-Control-Allow-Origin': '*',
};

function slugify(text: string): string {
  return String(text || 'event')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 60) || `item-${Date.now()}`;
}

function normalizeBoolInt(val: any, fallback = 0): number {
  if (val === undefined || val === null) return fallback;
  if (typeof val === 'boolean') return val ? 1 : 0;
  if (typeof val === 'number') return val ? 1 : 0;
  if (typeof val === 'string') return val === '1' || val.toLowerCase() === 'true' ? 1 : 0;
  return fallback;
}

function decorateItem(item: PortfolioRecord) {
  const effectivelyUpcoming = isItemEffectivelyUpcoming(item);
  let gallery: any[] = [];
  try {
    gallery = JSON.parse(item.gallery_json || '[]');
    if (!Array.isArray(gallery)) gallery = [];
  } catch {
    gallery = [];
  }

  return {
    ...item,
    is_upcoming: Number(item.is_upcoming) ? 1 : 0,
    show_on_home: Number(item.show_on_home) ? 1 : 0,
    show_in_portfolio: Number(item.show_in_portfolio) ? 1 : 0,
    effectively_upcoming: effectivelyUpcoming,
    gallery,
  };
}

function sortPortfolioItems(items: ReturnType<typeof decorateItem>[]) {
  return [...items].sort((a, b) => {
    if (a.effectively_upcoming !== b.effectively_upcoming) {
      return a.effectively_upcoming ? -1 : 1;
    }
    const orderDiff = (Number(a.sort_order) || 100) - (Number(b.sort_order) || 100);
    if (orderDiff !== 0) return orderDiff;
    return String(b.created_at || '').localeCompare(String(a.created_at || ''));
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function onRequestGet(context: any) {
  try {
    const url = new URL(context.request.url);
    const idParam = url.searchParams.get('id');
    const homeOnly = url.searchParams.get('home') === '1';
    const portfolioOnly = url.searchParams.get('portfolio') === '1';

    const db = context.env?.ANALYTICS_DB;
    let rawItems: PortfolioRecord[] = [];

    if (db) {
      await ensurePortfolioTables(db);
      if (idParam) {
        const single = await db
          .prepare('SELECT * FROM portfolio_items WHERE id = ?')
          .bind(idParam)
          .first();
        if (!single) {
          return new Response(JSON.stringify({ error: 'Program not found' }), {
            status: 404,
            headers: JSON_HEADERS,
          });
        }
        return new Response(JSON.stringify({ item: decorateItem(single), storageMode: 'Cloudflare D1' }), {
          status: 200,
          headers: JSON_HEADERS,
        });
      }

      const res = await db.prepare('SELECT * FROM portfolio_items').all();
      rawItems = (res?.results || []) as PortfolioRecord[];
    } else {
      if (idParam) {
        const found = localPortfolioStore.items.find((i) => i.id === idParam);
        if (!found) {
          return new Response(JSON.stringify({ error: 'Program not found' }), {
            status: 404,
            headers: JSON_HEADERS,
          });
        }
        return new Response(JSON.stringify({ item: decorateItem(found), storageMode: 'Local Fallback' }), {
          status: 200,
          headers: JSON_HEADERS,
        });
      }
      rawItems = localPortfolioStore.items;
    }

    let items = sortPortfolioItems(rawItems.map(decorateItem));

    if (homeOnly) {
      items = items.filter((item) => {
        if (!item.show_on_home) return false;
        // If marked as an upcoming event and its expiration date has passed, stop showing on Home Stream
        if (item.is_upcoming && !item.effectively_upcoming) return false;
        return true;
      });
    } else if (portfolioOnly) {
      items = items.filter((item) => Boolean(item.show_in_portfolio));
    }

    return new Response(
      JSON.stringify({
        items,
        storageMode: db ? 'Cloudflare D1 (Edge SQLite)' : 'Local Memory Fallback',
        timestamp: new Date().toISOString(),
      }),
      { status: 200, headers: JSON_HEADERS }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: 'Failed to load portfolio', details: err.message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}

export async function onRequestPost(context: any) {
  if (!(await verifyAdminRequest(context.request, context.env))) {
    return new Response(JSON.stringify({ error: 'Unauthorized. Admin authentication required.' }), {
      status: 401,
      headers: JSON_HEADERS,
    });
  }

  try {
    const body = await context.request.json();
    const title = String(body.title || '').trim();
    const summary = String(body.summary || '').trim();

    if (!title || !summary) {
      return new Response(
        JSON.stringify({ error: 'Title and short summary are required.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const db = context.env?.ANALYTICS_DB;
    if (db) await ensurePortfolioTables(db);

    let id = slugify(body.id || title);

    // Ensure unique ID
    if (db) {
      const existing = await db.prepare('SELECT id FROM portfolio_items WHERE id = ?').bind(id).first();
      if (existing) id = `${id}-${Date.now().toString(36).slice(-4)}`;
    } else {
      if (localPortfolioStore.items.some((i) => i.id === id)) {
        id = `${id}-${Date.now().toString(36).slice(-4)}`;
      }
    }

    const galleryArr = Array.isArray(body.gallery) ? body.gallery : [];
    const record: PortfolioRecord = {
      id,
      title,
      subtitle: String(body.subtitle || '').trim(),
      category: String(body.category || 'Gatherings').trim(),
      tag: String(body.tag || '').trim(),
      summary,
      details: String(body.details || '').trim(),
      event_date_label: String(body.event_date_label || '').trim(),
      event_end_iso: String(body.event_end_iso || '').trim(),
      venue: String(body.venue || '').trim(),
      is_upcoming: normalizeBoolInt(body.is_upcoming, 0),
      show_on_home: normalizeBoolInt(body.show_on_home, 0),
      show_in_portfolio: normalizeBoolInt(body.show_in_portfolio, 1),
      livestream_url: String(body.livestream_url || '').trim(),
      livestream_label: String(body.livestream_label || '').trim(),
      social_url: String(body.social_url || '').trim(),
      social_label: String(body.social_label || '').trim(),
      detail_url: String(body.detail_url || '').trim(),
      download_url: String(body.download_url || '').trim(),
      download_label: String(body.download_label || '').trim(),
      read_more_url: String(body.read_more_url || '').trim(),
      cover_image: String(body.cover_image || '').trim(),
      secondary_image: String(body.secondary_image || '').trim(),
      gallery_json: JSON.stringify(galleryArr),
      sort_order: Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 50,
    };

    if (db) {
      await db
        .prepare(
          `INSERT INTO portfolio_items (
            id, title, subtitle, category, tag, summary, details,
            event_date_label, event_end_iso, venue,
            is_upcoming, show_on_home, show_in_portfolio,
            livestream_url, livestream_label, social_url, social_label,
            detail_url, download_url, download_label, read_more_url,
            cover_image, secondary_image, gallery_json, sort_order
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          record.id,
          record.title,
          record.subtitle,
          record.category,
          record.tag,
          record.summary,
          record.details,
          record.event_date_label,
          record.event_end_iso,
          record.venue,
          record.is_upcoming,
          record.show_on_home,
          record.show_in_portfolio,
          record.livestream_url,
          record.livestream_label,
          record.social_url,
          record.social_label,
          record.detail_url,
          record.download_url,
          record.download_label,
          record.read_more_url,
          record.cover_image,
          record.secondary_image,
          record.gallery_json,
          record.sort_order
        )
        .run();
    } else {
      localPortfolioStore.items.unshift({
        ...record,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    }

    return new Response(JSON.stringify({ success: true, item: decorateItem(record) }), {
      status: 201,
      headers: JSON_HEADERS,
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: 'Create failed', details: err.message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}

async function handleUpdate(context: any, isPartial: boolean) {
  if (!(await verifyAdminRequest(context.request, context.env))) {
    return new Response(JSON.stringify({ error: 'Unauthorized. Admin authentication required.' }), {
      status: 401,
      headers: JSON_HEADERS,
    });
  }

  try {
    const body = await context.request.json();
    const id = String(body.id || '').trim();
    if (!id) {
      return new Response(JSON.stringify({ error: 'Missing item id.' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    const db = context.env?.ANALYTICS_DB;
    if (db) await ensurePortfolioTables(db);

    let existing: PortfolioRecord | null = null;
    if (db) {
      existing = await db.prepare('SELECT * FROM portfolio_items WHERE id = ?').bind(id).first();
    } else {
      existing = localPortfolioStore.items.find((i) => i.id === id) || null;
    }

    if (!existing) {
      return new Response(JSON.stringify({ error: 'Program not found.' }), {
        status: 404,
        headers: JSON_HEADERS,
      });
    }

    const pickStr = (key: keyof PortfolioRecord) => {
      if (isPartial && body[key] === undefined) return existing![key] as string;
      return String(body[key] ?? (isPartial ? existing![key] : '')).trim();
    };

    const galleryJson =
      body.gallery !== undefined
        ? JSON.stringify(Array.isArray(body.gallery) ? body.gallery : [])
        : body.gallery_json !== undefined
        ? String(body.gallery_json)
        : existing.gallery_json || '[]';

    const updated: PortfolioRecord = {
      id,
      title: pickStr('title') || existing.title,
      subtitle: pickStr('subtitle'),
      category: pickStr('category') || 'Gatherings',
      tag: pickStr('tag'),
      summary: pickStr('summary') || existing.summary,
      details: pickStr('details'),
      event_date_label: pickStr('event_date_label'),
      event_end_iso: pickStr('event_end_iso'),
      venue: pickStr('venue'),
      is_upcoming: normalizeBoolInt(body.is_upcoming, existing.is_upcoming),
      show_on_home: normalizeBoolInt(body.show_on_home, existing.show_on_home),
      show_in_portfolio: normalizeBoolInt(body.show_in_portfolio, existing.show_in_portfolio),
      livestream_url: pickStr('livestream_url'),
      livestream_label: pickStr('livestream_label'),
      social_url: pickStr('social_url'),
      social_label: pickStr('social_label'),
      detail_url: pickStr('detail_url'),
      download_url: pickStr('download_url'),
      download_label: pickStr('download_label'),
      read_more_url: pickStr('read_more_url'),
      cover_image: pickStr('cover_image'),
      secondary_image: pickStr('secondary_image'),
      gallery_json: galleryJson,
      sort_order:
        body.sort_order !== undefined && Number.isFinite(Number(body.sort_order))
          ? Number(body.sort_order)
          : existing.sort_order,
    };

    if (db) {
      await db
        .prepare(
          `UPDATE portfolio_items SET
            title = ?, subtitle = ?, category = ?, tag = ?, summary = ?, details = ?,
            event_date_label = ?, event_end_iso = ?, venue = ?,
            is_upcoming = ?, show_on_home = ?, show_in_portfolio = ?,
            livestream_url = ?, livestream_label = ?, social_url = ?, social_label = ?,
            detail_url = ?, download_url = ?, download_label = ?, read_more_url = ?,
            cover_image = ?, secondary_image = ?, gallery_json = ?, sort_order = ?,
            updated_at = CURRENT_TIMESTAMP
          WHERE id = ?`
        )
        .bind(
          updated.title,
          updated.subtitle,
          updated.category,
          updated.tag,
          updated.summary,
          updated.details,
          updated.event_date_label,
          updated.event_end_iso,
          updated.venue,
          updated.is_upcoming,
          updated.show_on_home,
          updated.show_in_portfolio,
          updated.livestream_url,
          updated.livestream_label,
          updated.social_url,
          updated.social_label,
          updated.detail_url,
          updated.download_url,
          updated.download_label,
          updated.read_more_url,
          updated.cover_image,
          updated.secondary_image,
          updated.gallery_json,
          updated.sort_order,
          id
        )
        .run();
    } else {
      const idx = localPortfolioStore.items.findIndex((i) => i.id === id);
      if (idx !== -1) {
        localPortfolioStore.items[idx] = { ...updated, updated_at: new Date().toISOString() };
      }
    }

    return new Response(JSON.stringify({ success: true, item: decorateItem(updated) }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: 'Update failed', details: err.message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}

export async function onRequestPut(context: any) {
  return handleUpdate(context, false);
}

export async function onRequestPatch(context: any) {
  return handleUpdate(context, true);
}

export async function onRequestDelete(context: any) {
  if (!(await verifyAdminRequest(context.request, context.env))) {
    return new Response(JSON.stringify({ error: 'Unauthorized. Admin authentication required.' }), {
      status: 401,
      headers: JSON_HEADERS,
    });
  }

  try {
    const url = new URL(context.request.url);
    let id = url.searchParams.get('id') || '';
    if (!id) {
      const body = await context.request.json().catch(() => ({}));
      id = String(body.id || '').trim();
    }

    if (!id) {
      return new Response(JSON.stringify({ error: 'Missing item id to delete.' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    const db = context.env?.ANALYTICS_DB;
    if (db) {
      await ensurePortfolioTables(db);
      await db.prepare('DELETE FROM portfolio_items WHERE id = ?').bind(id).run();
    } else {
      localPortfolioStore.items = localPortfolioStore.items.filter((i) => i.id !== id);
    }

    return new Response(JSON.stringify({ success: true, deletedId: id }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: 'Delete failed', details: err.message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}
