import { writable } from 'svelte/store'

/** @type {string} */
const STORAGE_KEY = 'shiru-theme'
/** @type {Writable<string>} */
export const theme = writable(getInitialTheme())

/**
 * Resolves the initial theme from localStorage, falling back to the OS preference.
 *
 * @returns {'dark' | 'light'}
 */
function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

/** Toggles the active theme between 'dark' and 'light'. */
export function toggleTheme() {
  theme.update((theme) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, next)
    return next
  })
}

if (typeof window !== 'undefined') {
  theme.subscribe((value) => {
    document.documentElement.setAttribute('data-theme', value)
  })
}