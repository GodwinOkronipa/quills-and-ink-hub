// Shared Portfolio & Upcoming Events Schema Bootstrap, Seed Data & Local Memory Fallback

export interface GalleryPhoto {
  src: string;
  caption?: string;
  tag?: string;
}

export interface PortfolioRecord {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tag: string;
  summary: string;
  details: string;
  event_date_label: string;
  event_end_iso: string;
  venue: string;
  is_upcoming: number;
  show_on_home: number;
  show_in_portfolio: number;
  livestream_url: string;
  livestream_label: string;
  social_url: string;
  social_label: string;
  detail_url: string;
  download_url: string;
  download_label: string;
  read_more_url: string;
  cover_image: string;
  secondary_image: string;
  gallery_json: string;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export const INITIAL_PORTFOLIO_ITEMS: PortfolioRecord[] = [
  {
    id: 'regina-evelyn-naana-adu-asare',
    title: 'Mrs. Regina Evelyn Naana Adu-Asare (Adwoa Amissah)',
    subtitle: 'Adwoa Amissah · 1959 – 2026',
    category: 'Gatherings',
    tag: '12–13 Dec 2026 · Amrahia-Otinibi & Achimota',
    summary:
      'Solemn Laying-in-State, Burial Service, and Final Funeral Rites held on Saturday 12th December 2026 at V138 Honey Crisp Street, Amrahia-Otinibi, followed by Thanksgiving Service on Sunday 13th December 2026 at The Church in Accra, Achimota, with diaspora live stream coverage.',
    details:
      'Laying-In-State: Saturday, 12th December, 2026 (07:30 AM – 08:30 AM GMT) at her residence, V138 Honey Crisp Street, Amrahia-Otinibi near Sky City Hotel.\n\nBurial Service & Final Funeral Rites: Saturday, 12th December, 2026 (09:00 AM GMT) at her residence, V138 Honey Crisp Street, Amrahia-Otinibi near Sky City Hotel off the Adenta-Dodowa road.\n\nThanksgiving Service: Sunday, 13th December, 2026 (09:30 AM GMT) at the Meeting Hall of The Church in Accra, Achimota near Kingsby Roundabout, and thereafter to her residence, V138 Honey Crisp Street, Amrahia-Otinibi.',
    event_date_label: 'Sat 12th – Sun 13th December, 2026',
    event_end_iso: '2026-12-13T23:59:59Z',
    venue: 'V138 Honey Crisp Street, Amrahia-Otinibi & The Church in Accra, Achimota',
    is_upcoming: 0,
    show_on_home: 0,
    show_in_portfolio: 1,
    livestream_url: 'https://youtube.com/live/rcek2WodJqM?feature=share',
    livestream_label: 'Join Live Stream (YouTube)',
    social_url: 'https://www.instagram.com/quillsninkhub',
    social_label: 'View Social Updates',
    detail_url: '/portfolio/regina-evelyn-naana-adu-asare',
    download_url: '',
    download_label: '',
    read_more_url: '',
    cover_image: '/images/portfolio/regina-evelyn-naana-adu-asare/01-peaceful-transition-announcement.jpg',
    secondary_image: '/images/portfolio/regina-evelyn-naana-adu-asare/02-funeral-invitation-arrangements.jpg',
    gallery_json: JSON.stringify([
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/01-peaceful-transition-announcement.jpg',
        caption: 'Peaceful Transition — Official Funeral Announcement',
        tag: 'Official Obituary Poster',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/02-funeral-invitation-arrangements.jpg',
        caption: 'Funeral Invitation & Schedule of Rites',
        tag: 'Formal Invitation',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/03-laying-in-state-farewell.jpg',
        caption: 'Laying-in-State Viewing & Family Farewell',
        tag: 'Laying-in-State',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/04-elders-mourners-reflection.jpg',
        caption: 'Elders & Mourners in Quiet Reflection',
        tag: 'Memorial Gathering',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/05-memorial-tribute-display.jpg',
        caption: 'Memorial Tribute Display & Red-Black Canopy',
        tag: 'Venue & Staging',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/06-biography-brochure-reading.jpg',
        caption: 'Reading the Commemorative Biography Brochure',
        tag: 'Brochure & Print',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/07-framed-portrait-wreaths.jpg',
        caption: 'Framed Memorial Portrait & Floral Wreaths',
        tag: 'Portrait & Floral',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/08-pallbearers-kente-casket.jpg',
        caption: 'Pallbearers Carrying the Kente-Draped Casket',
        tag: 'Procession',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/09-final-farewell-hearse.jpg',
        caption: 'Final Goodbyes at the Hearse',
        tag: 'Final Farewell',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/10-procession-motorcade-escort.jpg',
        caption: 'Funeral Procession & Motorcade Escort',
        tag: 'Cortege',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/11-cemetery-arrival-transfer.jpg',
        caption: 'Arrival at the Cemetery & Committal Transfer',
        tag: 'Committal',
      },
      {
        src: '/images/portfolio/regina-evelyn-naana-adu-asare/12-graveside-wreath-laying.jpg',
        caption: 'Laying of Floral Wreaths at the Graveside',
        tag: 'Graveside Rites',
      },
    ]),
    sort_order: 10,
  },
  {
    id: 'william-dowridge-adu-asare',
    title: 'Funeral Service of the Late William Dowridge Adu-Asare Snr (Kwame Adu)',
    subtitle: 'Kwame Adu · 1960 – 2026',
    category: 'Gatherings',
    tag: 'Achimota, Accra · May 2026',
    summary:
      'Solemn burial and funeral rites held on 2nd–3rd May 2026 at The Church in Accra and Dreamz & Memoriez Events Garden, Achimota. Laying-in-state logistics, candlelight memorial shrine, protocol donation secretariat, and family tribute facilitation.',
    details: '',
    event_date_label: '2nd – 3rd May, 2026',
    event_end_iso: '',
    venue: 'The Church in Accra & Dreamz & Memoriez Events Garden, Achimota',
    is_upcoming: 0,
    show_on_home: 0,
    show_in_portfolio: 1,
    livestream_url: '',
    livestream_label: '',
    social_url: '',
    social_label: '',
    detail_url: '/portfolio/william-dowridge-adu-asare',
    download_url: '/downloads/william-dowridge-adu-asare-brochure.pdf',
    download_label: 'Download Memorial Brochure (PDF)',
    read_more_url: '',
    cover_image: '/images/portfolio/william-dowridge-adu-asare/01-memorial-portrait-registry.jpg',
    secondary_image: '',
    gallery_json: '[]',
    sort_order: 20,
  },
  {
    id: 'diaspora-cantonments',
    title: 'Diaspora-Supported Service · Cantonments',
    subtitle: 'Hybrid Coordination',
    category: 'Gatherings',
    tag: 'Hybrid Coordination',
    summary:
      'Seamless synchronization between Accra organizers and diaspora family in London and Calgary, featuring synchronized livestream and hybrid eulogy readings.',
    details: '',
    event_date_label: '',
    event_end_iso: '',
    venue: 'Cantonments, Accra',
    is_upcoming: 0,
    show_on_home: 0,
    show_in_portfolio: 1,
    livestream_url: '',
    livestream_label: '',
    social_url: '',
    social_label: '',
    detail_url: '',
    download_url: '',
    download_label: '',
    read_more_url: '',
    cover_image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=70',
    secondary_image: '',
    gallery_json: '[]',
    sort_order: 30,
  },
  {
    id: 'nicholas-nii-adamma',
    title: 'Memorial Service of the Late Nicholas Nii Adamma Ammah (Opanin Kwame Darko)',
    subtitle: 'Opanin Kwame Darko · 30-03-2019',
    category: 'Gatherings',
    tag: 'Lashibi Funeral Home · 30-03-2019',
    summary:
      "Solemn thanksgiving and memorial service held on 30-03-2019 at All Souls' Chapel, Lashibi Funeral Home. Ceremonial Kente casket styling, bespoke floral artistry, order of service coordination, and keepsake print literature.",
    details: '',
    event_date_label: '30th March, 2019',
    event_end_iso: '',
    venue: "All Souls' Chapel, Lashibi Funeral Home",
    is_upcoming: 0,
    show_on_home: 0,
    show_in_portfolio: 1,
    livestream_url: '',
    livestream_label: '',
    social_url: '',
    social_label: '',
    detail_url: '/portfolio/nicholas-nii-adamma',
    download_url: '',
    download_label: '',
    read_more_url: '/literary#panel-nicholas-adamma',
    cover_image: '/images/portfolio/nicholas-nii-adamma/01-casket-kente-tribute.jpg',
    secondary_image: '',
    gallery_json: '[]',
    sort_order: 40,
  },
  {
    id: 'floral-sanctuary',
    title: 'Floral Sanctuary & Memorial Wreaths',
    subtitle: 'Bespoke Tribute Floristry',
    category: 'Décor & Floral',
    tag: 'Floral Design',
    summary:
      'Curated white roses, lilies, and lush greenery accents arranged to provide a serene, dignified atmosphere for the viewing and service.',
    details: '',
    event_date_label: '',
    event_end_iso: '',
    venue: 'Greater Accra',
    is_upcoming: 0,
    show_on_home: 0,
    show_in_portfolio: 1,
    livestream_url: '',
    livestream_label: '',
    social_url: '',
    social_label: '',
    detail_url: '',
    download_url: '',
    download_label: '',
    read_more_url: '',
    cover_image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=70',
    secondary_image: '',
    gallery_json: '[]',
    sort_order: 50,
  },
  {
    id: 'nathaniel-owusu-acheaw',
    title: 'Memorial Keepsake Brochure · Late Nathaniel Owusu-Acheaw (Agya Owusu)',
    subtitle: 'Agya Owusu · 1948 – 2026',
    category: 'Brochures & Print',
    tag: 'Keepsake Publication · 7.4 MB PDF',
    summary:
      'A dignified 20-page commemorative keepsake brochure honoring Opanin Nathaniel Owusu-Acheaw (July 24, 1948 – March 29, 2026). Compiles his complete order of service, biographical narrative, family tributes, hymns, and photo retrospectives.',
    details: '',
    event_date_label: 'March 2026',
    event_end_iso: '',
    venue: 'Accra, Ghana',
    is_upcoming: 0,
    show_on_home: 0,
    show_in_portfolio: 1,
    livestream_url: '',
    livestream_label: '',
    social_url: '',
    social_label: '',
    detail_url: '',
    download_url: '/downloads/nathaniel-owusu-acheaw-brochure.pdf',
    download_label: 'Download Keepsake Brochure (PDF)',
    read_more_url: '/literary#panel-owusu-acheaw',
    cover_image: '/images/portfolio/nathaniel-owusu-acheaw-portrait.jpg',
    secondary_image: '',
    gallery_json: '[]',
    sort_order: 60,
  },
];

// Local memory fallback when D1 is unavailable (pure static/local preview)
export const localPortfolioStore: {
  items: PortfolioRecord[];
  media: Record<string, { mime_type: string; data_base64: string }>;
} = {
  items: INITIAL_PORTFOLIO_ITEMS.map((item) => ({ ...item })),
  media: {},
};

let schemaInitialized = false;

export async function ensurePortfolioTables(db: any): Promise<void> {
  if (!db) return;

  if (!schemaInitialized) {
    await db.batch([
      db.prepare(`CREATE TABLE IF NOT EXISTS portfolio_items (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        subtitle TEXT,
        category TEXT NOT NULL DEFAULT 'Gatherings',
        tag TEXT,
        summary TEXT NOT NULL,
        details TEXT,
        event_date_label TEXT,
        event_end_iso TEXT,
        venue TEXT,
        is_upcoming INTEGER DEFAULT 0,
        show_on_home INTEGER DEFAULT 0,
        show_in_portfolio INTEGER DEFAULT 1,
        livestream_url TEXT,
        livestream_label TEXT,
        social_url TEXT,
        social_label TEXT,
        detail_url TEXT,
        download_url TEXT,
        download_label TEXT,
        read_more_url TEXT,
        cover_image TEXT,
        secondary_image TEXT,
        gallery_json TEXT DEFAULT '[]',
        sort_order INTEGER DEFAULT 100,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS portfolio_media (
        id TEXT PRIMARY KEY,
        filename TEXT,
        mime_type TEXT NOT NULL,
        data_base64 TEXT NOT NULL,
        size_bytes INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS site_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`),
    ]);
    schemaInitialized = true;
  }

  // Seed initial items exactly once so deletions persist
  const seededRow = await db
    .prepare(`SELECT value FROM site_settings WHERE key = 'portfolio_seeded'`)
    .first()
    .catch(() => null);

  if (!seededRow) {
    const inserts = INITIAL_PORTFOLIO_ITEMS.map((item) =>
      db
        .prepare(
          `INSERT OR IGNORE INTO portfolio_items (
            id, title, subtitle, category, tag, summary, details,
            event_date_label, event_end_iso, venue,
            is_upcoming, show_on_home, show_in_portfolio,
            livestream_url, livestream_label, social_url, social_label,
            detail_url, download_url, download_label, read_more_url,
            cover_image, secondary_image, gallery_json, sort_order
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          item.id,
          item.title,
          item.subtitle,
          item.category,
          item.tag,
          item.summary,
          item.details,
          item.event_date_label,
          item.event_end_iso,
          item.venue,
          item.is_upcoming,
          item.show_on_home,
          item.show_in_portfolio,
          item.livestream_url,
          item.livestream_label,
          item.social_url,
          item.social_label,
          item.detail_url,
          item.download_url,
          item.download_label,
          item.read_more_url,
          item.cover_image,
          item.secondary_image,
          item.gallery_json,
          item.sort_order
        )
    );

    inserts.push(
      db
        .prepare(
          `INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES ('portfolio_seeded', '1', CURRENT_TIMESTAMP)`
        )
    );

    await db.batch(inserts);
  } else {
    // Upgrade previously seeded Regina row if it still points to the generic channel URL or previous stream URL
    await db
      .prepare(
        `UPDATE portfolio_items
         SET livestream_url = ?, updated_at = CURRENT_TIMESTAMP
         WHERE id = 'regina-evelyn-naana-adu-asare'
           AND (
             livestream_url IS NULL
             OR livestream_url = ''
             OR livestream_url = 'https://youtube.com/@quillsninkhub?si=31S-2wMesX_K7Okd'
             OR livestream_url = 'https://www.youtube.com/live/RudxRQam15s?si=E9kmWxC7eAX_b4nb'
           )`
      )
      .bind('https://youtube.com/live/rcek2WodJqM?feature=share')
      .run()
      .catch(() => null);
  }
}

export function isItemEffectivelyUpcoming(item: PortfolioRecord): boolean {
  if (!item.is_upcoming) return false;
  if (!item.event_end_iso) return true;
  const parsed = Date.parse(item.event_end_iso);
  if (Number.isNaN(parsed)) return true;
  return Date.now() <= parsed;
}
