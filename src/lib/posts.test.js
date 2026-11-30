import { describe, expect, it } from 'vitest'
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
    expect(slugFromPath('/content/hello-world.md')).toBe('hello-world')
    expect(slugFromPath('content/how-this-blog-works.md')).toBe('how-this-blog-works')
  })

  it('handles files without an extension', () => {
    expect(slugFromPath('/content/plain')).toBe('plain')
  })
})

describe('normalizeTags', () => {
  it('keeps arrays clean', () => {
    expect(normalizeTags([' meta ', 'workflow', ''])).toEqual(['meta', 'workflow'])
  })

  it('splits comma separated strings', () => {
    expect(normalizeTags('meta, workflow')).toEqual(['meta', 'workflow'])
  })

  it('falls back to an empty array', () => {
    expect(normalizeTags(undefined)).toEqual([])
    expect(normalizeTags(null)).toEqual([])
  })
})

describe('toIsoDate', () => {
  it('normalises Date objects', () => {
    expect(toIsoDate(new Date('2025-11-29T00:00:00Z'))).toBe('2025-11-29')
  })

  it('truncates timestamps', () => {
    expect(toIsoDate('2025-11-29T13:45:00Z')).toBe('2025-11-29')
  })

  it('returns an empty string when missing', () => {
    expect(toIsoDate(undefined)).toBe('')
  })
})

describe('sortPosts', () => {
  it('sorts newest first', () => {
    const sorted = sortPosts([
      { slug: 'a', title: 'A', date: '2025-01-01' },
      { slug: 'c', title: 'C', date: '2025-11-29' },
      { slug: 'b', title: 'B', date: '2025-06-15' },
    ])
    expect(sorted.map((post) => post.slug)).toEqual(['c', 'b', 'a'])
  })

  it('pushes undated posts to the end', () => {
    const sorted = sortPosts([
      { slug: 'undated', title: 'Undated', date: '' },
      { slug: 'dated', title: 'Dated', date: '2025-01-01' },
    ])
    expect(sorted.map((post) => post.slug)).toEqual(['dated', 'undated'])
  })

  it('breaks ties by title and does not mutate the input', () => {
    const input = [
      { slug: 'b', title: 'Bravo', date: '2025-01-01' },
      { slug: 'a', title: 'Alpha', date: '2025-01-01' },
    ]
    const sorted = sortPosts(input)
    expect(sorted.map((post) => post.slug)).toEqual(['a', 'b'])
    expect(input.map((post) => post.slug)).toEqual(['b', 'a'])
  })
})

describe('formatDate', () => {
  it('formats ISO dates in UTC', () => {
    expect(formatDate('2025-11-29')).toBe('Nov 29, 2025')
  })

  it('returns an empty string for missing values', () => {
    expect(formatDate('')).toBe('')
  })
})

describe('postPath', () => {
  it('builds the linkable hash route', () => {
    expect(postPath('hello')).toBe('/post/hello')
  })

  it('encodes awkward slugs', () => {
    expect(postPath('a b')).toBe('/post/a%20b')
  })
})
