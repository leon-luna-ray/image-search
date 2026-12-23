const ALLOWED = [/^\/photos\/random$/, /^\/search\/photos$/, /^\/photos\/[\w-]+\/download$/];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/api/, '');

    if (request.method !== 'GET' || !ALLOWED.some((re) => re.test(path))) {
      return new Response('Not found', { status: 404 });
    }

    return fetch(`https://api.unsplash.com${path}${url.search}`, {
      headers: { Authorization: `Client-ID ${env.UNSPLASH_ACCESS_KEY}`, 'Accept-Version': 'v1' },
    });
  },
};
