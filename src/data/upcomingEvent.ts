// Single source of truth for the upcoming December 2026 memorial event
// After 2026-12-13T23:59:59Z (end of Sunday, 13th Dec 2026 GMT),
// the homepage promos automatically hide and portfolio entries transition to past retrospective mode.
export const REGINA_EVENT_END_ISO = '2026-12-13T23:59:59Z';
export const REGINA_LIVESTREAM_URL = 'https://youtube.com/live/rcek2WodJqM?feature=share';

export function isReginaEventPast(): boolean {
  return Date.now() > Date.parse(REGINA_EVENT_END_ISO);
}
