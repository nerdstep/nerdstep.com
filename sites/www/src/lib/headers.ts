// The headers every answer from the Worker carries, to limit what a page can load and who can
// put it in a frame. Files in `public/` are served without the Worker, so they don't get them.

/**
 * What the page may load, as a Content-Security-Policy. Everything is the site's own. A script
 * written into the page runs only if it carries this request's nonce, which the router puts on
 * the ones it writes.
 */
export function policyFor(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'`,
    // The honeycomb and its animations set positions in `style` attributes.
    "style-src 'self' 'unsafe-inline'",
    // The honeycomb's cell shape is a picture written into the stylesheet.
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ')
}

export function securityHeaders(nonce: string): Headers {
  return new Headers({
    'Content-Security-Policy': policyFor(nonce),
    // For browsers that don't read `frame-ancestors`.
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  })
}

/** A value no one can guess, new for every request. */
export function newNonce(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return btoa(String.fromCodePoint(...bytes))
}
