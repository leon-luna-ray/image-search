const ALLOWED = [/^\/photos\/random$/, /^\/search\/photos$/, /^\/photos\/[\w-]+\/download$/];

const SEARCH_TTL = 3600;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/api/, '');

    if (request.method !== 'GET' || !ALLOWED.some((re) => re.test(path))) {
      return new Response('Not found', { status: 404 });
    }

    const { success } = await env.API_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' });
    if (!success) {
      return new Response('Too many requests', { status: 429, headers: { 'Retry-After': '60' } });
    }

    // Random photos must stay uncached or Shuffle would repeat itself
    const cacheable = path === '/search/photos';

    const upstream = await fetch(`https://api.unsplash.com${path}${url.search}`, {
      headers: { Authorization: `Client-ID ${env.UNSPLASH_ACCESS_KEY}`, 'Accept-Version': 'v1' },
      ...(cacheable && { cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': SEARCH_TTL, '300-599': -1 } } }),
    });
    if (!cacheable || !upstream.ok) return upstream;

    const response = new Response(upstream.body, upstream);
    response.headers.set('Cache-Control', `private, max-age=${SEARCH_TTL}`);
    return response;
  },
};
