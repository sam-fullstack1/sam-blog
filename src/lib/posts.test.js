import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  formatDate,
  normalizeTags,
  postPath,
  slugFromPath,
  sortPosts,
  toIsoDate,
} from './posts.js'

describe('slugFromPath', () => {
  it('strips the directory and .md extension', () => {
    assert.equal(slugFromPath('/content/hello-world.md'), 'hello-world')
    assert.equal(slugFromPath('content/how-this-blog-works.md'), 'how-this-blog-works')
  })

  it('handles files without an extension', () => {
    assert.equal(slugFromPath('/content/plain'), 'plain')
  })
})

describe('normalizeTags', () => {
  it('keeps arrays clean', () => {
    assert.deepEqual(normalizeTags([' meta ', 'workflow', '']), ['meta', 'workflow'])
  })

  it('splits comma separated strings', () => {
    assert.deepEqual(normalizeTags('meta, workflow'), ['meta', 'workflow'])
  })

  it('falls back to an empty array', () => {
    assert.deepEqual(normalizeTags(undefined), [])
    assert.deepEqual(normalizeTags(null), [])
  })
})

describe('toIsoDate', () => {
  it('normalises Date objects', () => {
    assert.equal(toIsoDate(new Date('2025-11-29T00:00:00Z')), '2025-11-29')
  })

  it('truncates timestamps', () => {
    assert.equal(toIsoDate('2025-11-29T13:45:00Z'), '2025-11-29')
  })

  it('returns an empty string when missing', () => {
    assert.equal(toIsoDate(undefined), '')
  })
})

describe('sortPosts', () => {
  it('sorts newest first', () => {
    const sorted = sortPosts([
      { slug: 'a', title: 'A', date: '2025-01-01' },
      { slug: 'c', title: 'C', date: '2025-11-29' },
      { slug: 'b', title: 'B', date: '2025-06-15' },
    ])
    assert.deepEqual(
      sorted.map((post) => post.slug),
      ['c', 'b', 'a']
    )
  })

  it('pushes undated posts to the end', () => {
    const sorted = sortPosts([
      { slug: 'undated', title: 'Undated', date: '' },
      { slug: 'dated', title: 'Dated', date: '2025-01-01' },
    ])
    assert.deepEqual(
      sorted.map((post) => post.slug),
      ['dated', 'undated']
    )
  })

  it('breaks ties by title and does not mutate the input', () => {
    const input = [
      { slug: 'b', title: 'Bravo', date: '2025-01-01' },
      { slug: 'a', title: 'Alpha', date: '2025-01-01' },
    ]
    const sorted = sortPosts(input)
    assert.deepEqual(
      sorted.map((post) => post.slug),
      ['a', 'b']
    )
    assert.deepEqual(
      input.map((post) => post.slug),
      ['b', 'a']
    )
  })
})

describe('formatDate', () => {
  it('formats ISO dates in UTC', () => {
    assert.equal(formatDate('2025-11-29'), 'Nov 29, 2025')
  })

  it('returns an empty string for missing values', () => {
    assert.equal(formatDate(''), '')
  })
})

describe('postPath', () => {
  it('builds the linkable hash route', () => {
    assert.equal(postPath('hello'), '/post/hello')
  })

  it('encodes awkward slugs', () => {
    assert.equal(postPath('a b'), '/post/a%20b')
  })
})
