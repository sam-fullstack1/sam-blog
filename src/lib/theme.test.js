import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  applyTheme,
  DARK,
  isTheme,
  LIGHT,
  readAppliedTheme,
  readStoredTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
  themeFromPreference,
  toggledTheme,
  writeStoredTheme,
} from './theme.js'

/** Minimal localStorage stand-in. */
function fakeStorage(initial = {}) {
  const data = new Map(Object.entries(initial))
  return {
    data,
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
  }
}

/** Minimal element stand-in for the `data-bs-theme` attribute. */
function fakeElement() {
  const attributes = new Map()
  return {
    attributes,
    getAttribute: (name) => (attributes.has(name) ? attributes.get(name) : null),
    setAttribute: (name, value) => attributes.set(name, String(value)),
  }
}

describe('isTheme', () => {
  it('accepts only light and dark', () => {
    assert.equal(isTheme('light'), true)
    assert.equal(isTheme('dark'), true)
    assert.equal(isTheme('DARK'), false)
    assert.equal(isTheme('auto'), false)
    assert.equal(isTheme(null), false)
  })
})

describe('toggledTheme', () => {
  it('flips both ways', () => {
    assert.equal(toggledTheme(LIGHT), DARK)
    assert.equal(toggledTheme(DARK), LIGHT)
  })

  it('treats anything unknown as light', () => {
    assert.equal(toggledTheme(undefined), DARK)
  })
})

describe('themeFromPreference', () => {
  it('maps prefers-color-scheme', () => {
    assert.equal(themeFromPreference(true), DARK)
    assert.equal(themeFromPreference(false), LIGHT)
  })
})

describe('readStoredTheme', () => {
  it('reads a saved theme', () => {
    assert.equal(readStoredTheme(fakeStorage({ [THEME_STORAGE_KEY]: 'dark' })), DARK)
  })

  it('ignores junk values', () => {
    assert.equal(readStoredTheme(fakeStorage({ [THEME_STORAGE_KEY]: 'neon' })), null)
    assert.equal(readStoredTheme(fakeStorage()), null)
    assert.equal(readStoredTheme(undefined), null)
  })

  it('survives storage that throws', () => {
    const hostile = {
      getItem() {
        throw new Error('blocked')
      },
    }
    assert.equal(readStoredTheme(hostile), null)
  })
})

describe('writeStoredTheme', () => {
  it('persists a valid theme', () => {
    const storage = fakeStorage()
    writeStoredTheme(storage, DARK)
    assert.equal(storage.getItem(THEME_STORAGE_KEY), DARK)
  })

  it('does not persist junk and never throws', () => {
    const storage = fakeStorage()
    writeStoredTheme(storage, 'neon')
    assert.equal(storage.getItem(THEME_STORAGE_KEY), null)

    assert.doesNotThrow(() =>
      writeStoredTheme(
        {
          setItem() {
            throw new Error('quota')
          },
        },
        LIGHT
      )
    )
  })
})

describe('resolveTheme', () => {
  it('prefers an explicit saved choice over the OS preference', () => {
    assert.equal(resolveTheme({ storage: fakeStorage({ theme: 'light' }), prefersDark: true }), LIGHT)
  })

  it('falls back to the OS preference', () => {
    assert.equal(resolveTheme({ storage: fakeStorage(), prefersDark: true }), DARK)
    assert.equal(resolveTheme({ storage: fakeStorage(), prefersDark: false }), LIGHT)
    assert.equal(resolveTheme(), LIGHT)
  })
})

describe('applyTheme / readAppliedTheme', () => {
  it('sets data-bs-theme on the target element', () => {
    const element = fakeElement()
    assert.equal(applyTheme(DARK, element), DARK)
    assert.equal(element.getAttribute('data-bs-theme'), DARK)
    assert.equal(readAppliedTheme(element), DARK)

    applyTheme(LIGHT, element)
    assert.equal(readAppliedTheme(element), LIGHT)
  })

  it('ignores invalid themes and missing targets', () => {
    const element = fakeElement()
    assert.equal(applyTheme('neon', element), null)
    assert.equal(element.getAttribute('data-bs-theme'), null)
    assert.equal(applyTheme(LIGHT, null), null)
  })

  it('returns null when no theme is applied yet', () => {
    assert.equal(readAppliedTheme(fakeElement()), null)
    assert.equal(readAppliedTheme(undefined), null)
  })
})
