import { expect, test } from 'bun:test'

import { newNonce, policyFor, securityHeaders } from './headers'

test('a script runs only from the site or with the request’s nonce', () => {
  const policy = policyFor('abc123')
  expect(policy).toContain("script-src 'self' 'nonce-abc123'")
  expect(policy).not.toContain("script-src 'self' 'unsafe-inline'")
  expect(policy).not.toContain('unsafe-eval')
})

test('the page can’t be put in a frame, by either header', () => {
  const headers = securityHeaders('abc123')
  expect(headers.get('Content-Security-Policy')).toContain("frame-ancestors 'none'")
  expect(headers.get('X-Frame-Options')).toBe('DENY')
})

test('a nonce is new each time and fits in a header', () => {
  const nonces = new Set(Array.from({ length: 50 }, newNonce))
  expect(nonces.size).toBe(50)
  for (const nonce of nonces) expect(nonce).toMatch(/^[A-Za-z0-9+/]{22}==$/)
})
