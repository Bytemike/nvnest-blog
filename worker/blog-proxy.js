// Cloudflare Worker: nvnest.com edge logic
//
// Routes (see wrangler.toml):
//   nvnest.com/blog*    -> reverse-proxy the Hugo blog from its Pages origin
//   www.nvnest.com/*    -> 301 redirect to the apex (nvnest.com)
//
// The blog is built with Hugo baseURL = "https://nvnest.com/blog/", so it emits
// root-relative links such as /blog/css/... . We strip the "/blog" prefix and
// fetch the same path from BLOG_ORIGIN (the blog Pages project host), keeping the
// browser URL on nvnest.com/blog/* (HTTP 200, no client redirect).
//
// Redirect hardening: any redirect the origin emits (e.g. Pages' "/foo.html ->
// /foo" 308) is rewritten so it stays on nvnest.com/blog instead of leaking the
// *.pages.dev host or dropping the "/blog" prefix.

const BLOG_PREFIX = "/blog";

// Retired posts removed from the Hugo source before 2026-11-28, mapped to the
// closest current post on the same topic. These URLs still earn impressions in
// Search Console, so answer them at the edge with a 301 to the successor post
// instead of serving stale Pages cache copies or a dead end. Cloudflare Pages
// keeps deleted files in its edge cache for up to 7 days, and purging the
// nvnest.com zone cannot clear the pages.dev cache, so the redirect must
// happen here. Mirrored as origin-relative rules in site/static/_redirects.
const REDIRECTS = new Map([
  // Canonical blog index: /blog (200 duplicate) -> /blog/ (301). Without this,
  // GSC reports /blog as "Alternate page with proper canonical tag".
  ["/blog", "/blog/"],
  // Retired pre-2026-11-28 tags that now 404 but still had impressions in GSC.
  // Both slash and no-slash spellings are answered (Pages serves the no-slash
  // form of other paths with a 308, but these paths no longer exist at all).
  ["/blog/tags/accounts-payable/", "/blog/tags/bookkeeping/"],
  ["/blog/tags/accounts-payable", "/blog/tags/bookkeeping/"],
  ["/blog/tags/document-extraction/", "/blog/post/what-is-an-auditable-ai-document-workspace/"],
  ["/blog/tags/document-extraction", "/blog/post/what-is-an-auditable-ai-document-workspace/"],
  ["/blog/tags/invoice-automation/", "/blog/post/what-is-an-auditable-ai-document-workspace/"],
  ["/blog/tags/invoice-automation", "/blog/post/what-is-an-auditable-ai-document-workspace/"],
  ["/blog/tags/logistics/", "/blog/post/organize-client-financial-documents/"],
  ["/blog/tags/logistics", "/blog/post/organize-client-financial-documents/"],
  ["/blog/tags/supply-chain/", "/blog/post/organize-client-financial-documents/"],
  ["/blog/tags/supply-chain", "/blog/post/organize-client-financial-documents/"],
  ["/blog/tags/traceability/", "/blog/post/prove-who-approved-a-document/"],
  ["/blog/tags/traceability", "/blog/post/prove-who-approved-a-document/"],
  ["/blog/post/ap-team-should-verify-data/", "/blog/post/prove-who-approved-a-document/"],
  ["/blog/post/automate-bill-of-lading/", "/blog/post/organize-client-financial-documents/"],
  ["/blog/post/click-the-number/", "/blog/post/what-is-click-to-source/"],
  ["/blog/post/cut-invoice-processing/", "/blog/post/collect-client-invoices-through-whatsapp/"],
  ["/blog/post/extracting-supply-documents/", "/blog/post/organize-client-financial-documents/"],
  ["/blog/post/extract-invoice-total/", "/blog/post/correct-an-incorrect-invoice-total/"],
  ["/blog/post/handle-mismatched/", "/blog/post/conflicting-dates-and-unclear-fields/"],
  ["/blog/post/handling-conflicting-dates/", "/blog/post/conflicting-dates-and-unclear-fields/"],
  ["/blog/post/how-to-automate-invoice/", "/blog/post/collect-client-invoices-through-whatsapp/"],
  ["/blog/post/most-reliable-way/", "/blog/post/collect-client-invoices-through-whatsapp/"],
  ["/blog/post/turning-supplier-invoices-into-clean-data/", "/blog/post/prepare-documents-for-export/"],
]);

function toPublicPath(pathname) {
  if (pathname === BLOG_PREFIX || pathname.startsWith(BLOG_PREFIX + "/")) {
    return pathname; // already prefixed
  }
  return BLOG_PREFIX + (pathname.startsWith("/") ? pathname : "/" + pathname);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // www.nvnest.com/<path> -> https://nvnest.com/<path> (301)
    if (url.hostname === "www.nvnest.com" || url.hostname.startsWith("www.")) {
      const target = new URL(request.url);
      target.hostname = url.hostname.replace(/^www\./, "");
      return Response.redirect(target.toString(), 301);
    }

    // Retired posts: forward to the successor post (301) at the edge so the
    // Pages edge cache never serves a stale copy of a deleted post.
    const redirectTo = REDIRECTS.get(url.pathname);
    if (redirectTo) {
      const target = new URL(request.url);
      target.pathname = redirectTo;
      target.search = "";
      return Response.redirect(target.toString(), 301);
    }

    // /blog reverse proxy
    const origin = env.BLOG_ORIGIN;
    if (!origin) {
      return new Response("BLOG_ORIGIN is not configured", { status: 500 });
    }

    if (url.pathname === BLOG_PREFIX) {
      url.pathname = "/";
    } else if (url.pathname.startsWith(BLOG_PREFIX + "/")) {
      url.pathname = url.pathname.slice(BLOG_PREFIX.length);
    } else {
      return new Response("Not found", { status: 404 });
    }

    url.protocol = "https:";
    url.hostname = origin;

    const response = await fetch(new Request(url, request));
    const headers = new Headers(response.headers);

    // Keep origin redirects on the public host/path.
    const location = headers.get("location");
    if (location) {
      try {
        const loc = new URL(location, url);
        if (loc.hostname === origin) {
          loc.hostname = "nvnest.com";
          loc.port = "";
          loc.pathname = toPublicPath(loc.pathname);
          headers.set("location", loc.toString());
        } else if (location.startsWith("/")) {
          headers.set("location", toPublicPath(new URL(location, url).pathname) + new URL(location, url).search);
        }
      } catch {
        // leave malformed Location untouched
      }
    }

    // The blog origin carries `X-Robots-Tag: noindex` (to keep the raw
    // *.pages.dev host out of search results). Strip it here so the public
    // nvnest.com/blog pages stay indexable.
    headers.delete("x-robots-tag");

    // Security headers on every blog response. The origin only sets
    // X-Robots-Tag (see site/static/_headers), and the landing page serves
    // X-Frame-Options from its own _headers — the blog previously had none.
    // No CSP here: the pages rely on inline theme/header scripts and styles,
    // so a CSP needs a nonce/hash pass of its own.
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
