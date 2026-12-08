import { expect, test } from 'bun:test'

import { compact, repoAt, starsIn } from './index'

test('a repo is found only in a GitHub repo address', () => {
  expect(repoAt('https://github.com/nerdstep/roci')).toBe('nerdstep/roci')
  expect(repoAt('https://github.com/recipe-scrapers/recipe-scrapers/')).toBe(
    'recipe-scrapers/recipe-scrapers',
  )
  expect(repoAt('https://github.com/nerdstep/nerdstep.com')).toBe('nerdstep/nerdstep.com')
  expect(repoAt('https://apps.nerdstep.com/roci')).toBeNull()
  expect(repoAt('https://github.com/nerdstep')).toBeNull()
  expect(repoAt(undefined)).toBeNull()
})

test('stars are read from GitHub’s answer, and anything odd is no answer', () => {
  expect(starsIn('{"name":"tycho","stargazers_count":12}')).toBe(12)
  expect(starsIn('{"message":"API rate limit exceeded"}')).toBeNull()
  expect(starsIn('{"stargazers_count":"12"}')).toBeNull()
  expect(starsIn('{"stargazers_count":-1}')).toBeNull()
  expect(starsIn('<html>')).toBeNull()
})

test('a count fits on a button', () => {
  expect(compact(2)).toBe('2')
  expect(compact(950)).toBe('950')
  expect(compact(1234)).toBe('1.2K')
})
