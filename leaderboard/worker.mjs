// Public, casual leaderboard. A nickname is not a verified identity.
const origin = 'https://rahoebe.github.io';
const order = 'ORDER BY score DESC, level DESC, achieved, player';
const readTop = 'SELECT name, score, level FROM highscores ' + order + ' LIMIT 10';

function reply(status, data = {}) {
  const headers = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  };
  return Response.json(data, { status, headers });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/scores') return reply(404);
    const from = request.headers.get('Origin');
    if (from && from !== origin) return reply(403);
    if (request.method === 'OPTIONS') return reply(200);
    if (request.method === 'GET') {
      const { results } = await env.DB.prepare(readTop).all();
      return reply(200, { scores: results });
    }
    if (request.method !== 'POST') return reply(405);
    if (from !== origin) return reply(403);
    if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return reply(415);
    const length = Number(request.headers.get('Content-Length'));
    if (!length || length > 512) return reply(413);
    const { success } = await env.SUBMISSIONS.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
    if (!success) return reply(429);

    const data = await request.json().catch(() => null);
    const { name, score, level } = data || {};
    if (typeof name !== 'string' || name !== name.normalize('NFC').trim() ||
        !/^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,15}$/u.test(name) || name.includes('  ') ||
        !Number.isSafeInteger(level) || level < 1 || level > 10000 ||
        !Number.isSafeInteger(score) || score < 1 || score > 100000 * level + 75 * level * level) {
      return reply(400);
    }

    // Keep only the best result per nickname. A batch makes concurrent updates atomic.
    const player = name.toLowerCase();
    const [, , top] = await env.DB.batch([
      env.DB.prepare(
        'INSERT INTO highscores(player,name,score,level) VALUES(?,?,?,?) ' +
        'ON CONFLICT(player) DO UPDATE SET name=excluded.name, score=excluded.score, ' +
        'level=excluded.level, achieved=unixepoch() WHERE excluded.score > highscores.score ' +
        'OR (excluded.score = highscores.score AND excluded.level > highscores.level)'
      ).bind(player, name, score, level),
      env.DB.prepare('DELETE FROM highscores WHERE player IN (SELECT player FROM highscores ' + order + ' LIMIT -1 OFFSET 100)'),
      env.DB.prepare(readTop)
    ]);
    return reply(200, { scores: top.results });
  }
};
