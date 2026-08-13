const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

export function parsePagination(query) {
  const limit = Math.min(Number.parseInt(query.limit, 10) || DEFAULT_LIMIT, MAX_LIMIT);
  const offset = Math.max(Number.parseInt(query.offset, 10) || 0, 0);
  return { limit, offset };
}
