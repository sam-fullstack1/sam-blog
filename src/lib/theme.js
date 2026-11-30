/**
 * Theme helpers for the light/dark toggle.
 *
 * These are pure and dependency free (everything side-effecty is injected)
 * so they can be unit tested in Node, and so the same rules can be mirrored
 * by the tiny pre-paint script in `index.html`.
 */

/** localStorage key holding the visitor's explicit choice. */
export const THEME_STORAGE_KEY = 'theme'

export const LIGHT = 'light'
export const DARK = 'dark'

/** Bootstrap 5 only understands these two values for `data-bs-theme`. */
export function isTheme(value) {
  return value === LIGHT || value === DARK
}

/** The theme a single click should switch to. */
export function toggledTheme(theme) {
  return theme === DARK ? LIGHT : DARK
}

/** Maps a `prefers-color-scheme: dark` result to a theme. */
export function themeFromPreference(prefersDark) {
  return prefersDark ? DARK : LIGHT
}

/** Stored theme, or `null` when absent, invalid or storage is unavailable. */
export function readStoredTheme(storage) {
  try {
    const value = storage?.getItem(THEME_STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

/** Persists the theme; silently ignores blocked storage (private mode, quotas). */
export function writeStoredTheme(storage, theme) {
  try {
    if (isTheme(theme)) storage?.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // The in-memory choice still applies for this page view.
  }
}

/** An explicit choice wins; otherwise fall back to the OS preference. */
export function resolveTheme({ storage, prefersDark } = {}) {
  return readStoredTheme(storage) ?? themeFromPreference(Boolean(prefersDark))
}

/** Reads the theme currently applied to an element (usually `<html>`). */
export function readAppliedTheme(element) {
  const value = element?.getAttribute?.('data-bs-theme')
  return isTheme(value) ? value : null
}

/** Applies Bootstrap 5 dark mode by flipping `data-bs-theme` on `<html>`. */
export function applyTheme(theme, element) {
  const target = element ?? globalThis.document?.documentElement
  if (!target || !isTheme(theme)) return null
  target.setAttribute('data-bs-theme', theme)
  return theme
}
