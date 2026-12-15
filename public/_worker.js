const canonicalHost = 'iamrobin.ai';
const tycoonPath = '/meaning/Bran_lab/tycoon-titans/';
const robotWelcomeHeaders = {
  'Content-Signal': 'search=yes, ai-input=yes, ai-train=yes, use=reference',
  Link: '<https://iamrobin.ai/llms.txt>; rel="describedby"',
};

const securityHeaders = {
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://cdn.gtranslate.net; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self' https://translate-pa.googleapis.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests",
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), microphone=()',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
};

const embeddedMapSecurityHeaders = {
  ...securityHeaders,
  'Content-Security-Policy': securityHeaders['Content-Security-Policy'].replace(
    "frame-ancestors 'none'",
    "frame-ancestors 'self'",
  ),
  'X-Frame-Options': 'SAMEORIGIN',
};

function redirect(url, status) {
  return new Response(null, {
    status,
    headers: { ...securityHeaders, Location: url.toString() },
  });
}

const legacyLocaleRedirects = new Map([
  ['/resonance/', '/research/'],
  ['/identity/resonance/', '/research/'],
  ['/resonance/btc_probability_atlas/', '/asymmetry/btc_probability_atlas/'],
  ['/binary/joy/hkipoblindbox/', '/asymmetry/hkipoblindbox/'],
  ['/cn/', '/zh-hans/'],
  ['/cn/about/', '/zh-hans/about/'],
  ['/tw/', '/zh-hant/'],
  ['/tw/about/', '/zh-hant/about/'],
  ['/jp/', '/ja/'],
  ['/jp/about/', '/ja/about/'],
  ['/cn/books/', '/books/'],
  ['/cn/projects/', '/projects/'],
  ['/cn/writing/', '/binary/'],
  ['/cn/now/', '/network/'],
  ['/cn/contact/', '/network/'],
  ['/books/agi-awakening/', '/books/'],
  ['/books/build-1-billion-block/', '/books/'],
  ['/books/longevity-cheat-code/', '/books/'],
  ['/books/derivatives/', '/books/'],
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isProductionHost =
      url.hostname === canonicalHost || url.hostname === `www.${canonicalHost}`;

    if (isProductionHost && (url.protocol !== 'https:' || url.hostname !== canonicalHost)) {
      url.protocol = 'https:';
      url.hostname = canonicalHost;
      url.port = '';
      return redirect(url, 301);
    }

    if (/^\/egg\/?$/i.test(url.pathname)) {
      url.pathname = '/meaning/Bran_lab/basecamp-steal-an-egg-adventure/';
      return redirect(url, 301);
    }

    if (/^\/tycoon\/?$/i.test(url.pathname)) {
      url.pathname = tycoonPath;
      return redirect(url, 301);
    }

    // Keep shared/bookmarked arcade links on one canonical, case-sensitive path.
    const arcadePrefix = url.pathname.match(/^\/meaning\/bran_lab(?=\/|$)/i);
    if (arcadePrefix) {
      const canonicalPath = '/meaning/Bran_lab' + url.pathname.slice(arcadePrefix[0].length);
      const destination = canonicalPath === '/meaning/Bran_lab' ? canonicalPath + '/' : canonicalPath;
      if (url.pathname !== destination) {
        url.pathname = destination;
        return redirect(url, 301);
      }
    }

    if (/^\/ouroborous\//.test(url.pathname)) {
      url.pathname = url.pathname.replace(/^\/ouroborous\//, '/ouroboros/');
      return redirect(url, 301);
    }

    const normalizedLegacyPath = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
    const localizedDestination = legacyLocaleRedirects.get(normalizedLegacyPath);
    if (localizedDestination) {
      url.pathname = localizedDestination;
      return redirect(url, 301);
    }

    if (/^\/cn\/books\/[^/]+\/?$/.test(url.pathname)) {
      url.pathname = '/books/';
      return redirect(url, 301);
    }

    if (/^\/cn\/projects\/[^/]+\/?$/.test(url.pathname)) {
      url.pathname = '/projects/';
      return redirect(url, 301);
    }

    const legacyIdentity = url.pathname.match(/^\/identity\/(identity|asymmetry|meaning|resonance|research|ouroboros|binary|intelligence|network)\/?$/);
    if (legacyIdentity) {
      url.pathname = `/${legacyIdentity[1]}/`;
      return redirect(url, 301);
    }

    let response = await env.ASSETS.fetch(request);
    if (response.status === 404 && url.pathname !== '/404.html') {
      const notFoundUrl = new URL('/404.html', url);
      const notFound = await env.ASSETS.fetch(new Request(notFoundUrl, {
        method: request.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: request.headers,
      }));
      if (notFound.ok) {
        response = new Response(request.method === 'HEAD' ? null : notFound.body, {
          status: 404,
          headers: notFound.headers,
        });
      }
    }
    const headers = new Headers(response.headers);
    const responseSecurityHeaders = url.pathname === '/intelligence/supply-chain-map/'
      ? embeddedMapSecurityHeaders
      : securityHeaders;
    for (const [name, value] of Object.entries(responseSecurityHeaders)) headers.set(name, value);
    // IndexNow ownership files must stay plain text, including under edge headers.
    if (response.status === 200 && /^\/[a-f0-9]{32}\.txt$/.test(url.pathname)) {
      headers.set('Content-Type', 'text/plain; charset=utf-8');
    }
    const contentType = headers.get('Content-Type') ?? '';
    const tycoonDocument = url.pathname === tycoonPath || url.pathname === tycoonPath + 'index.html';
    // A revalidated document may arrive without Content-Type. Keep its original policy.
    const tycoonRevalidation = tycoonDocument && response.status === 304;
    if ((tycoonRevalidation || /^text\/html/i.test(contentType)) && /^\/meaning\/Bran_lab(?:\/|$)/.test(url.pathname)) {
      // Keep Cloudflare's automatic Web Analytics injection out of the arcade.
      headers.append('Cache-Control', 'no-transform');
      let policy = securityHeaders['Content-Security-Policy']
        .replace(' https://static.cloudflareinsights.com', '');
      // Only the game page can request exchange rates, stock prices and corporate actions.
      if (tycoonDocument && (response.ok || tycoonRevalidation)) {
        policy = policy.replace("connect-src 'self'", "connect-src 'self' https://data-api.ecb.europa.eu https://getmarkethistory.com https://yfin-h.tigzig.com");
      }
      headers.set('Content-Security-Policy', policy);
    }
    if (/^(?:text\/html|text\/markdown|text\/plain)/i.test(contentType)) {
      for (const [name, value] of Object.entries(robotWelcomeHeaders)) headers.set(name, value);
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });

  },
};
