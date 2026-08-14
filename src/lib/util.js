/** @type {string} */
export const GITHUB_URL = atob('aHR0cHM6Ly9naXRodWIuY29tL1JvY2tpbkNoYW9zL1NoaXJ1')
/** @type {string} */
export const GITLAB_URL = atob('aHR0cHM6Ly9naXRsYWIuY29tL1JvY2tpbkNoYW9zL1NoaXJ1')
/** @type {string} */
export const CODEBERG_URL = atob('aHR0cHM6Ly9jb2RlYmVyZy5vcmcvUm9ja2luQ2hhb3MvU2hpcnU=')
/** @type {string} */
export const SUPPORT_URL = atob('aHR0cHM6Ly9naXRodWIuY29tL1JvY2tpbkNoYW9zL1NoaXJ1L2lzc3Vlcw==')
/** @type {string} */
export const RELEASES_URL = atob('aHR0cHM6Ly9naXRodWIuY29tL1JvY2tpbkNoYW9zL1NoaXJ1L3JlbGVhc2Vz')
/** @type {string} */
export const LATEST_URL = atob('aHR0cHM6Ly9naXRodWIuY29tL1JvY2tpbkNoYW9zL1NoaXJ1L3JlbGVhc2VzL2xhdGVzdA==')
/** @type {string} */
export const API_LATEST_URL = atob('aHR0cHM6Ly9hcGkuZ2l0aHViLmNvbS9yZXBvcy9Sb2NraW5DaGFvcy9TaGlydS9yZWxlYXNlcy9sYXRlc3Q=')
/** @type {string} */
export const DUMMY_EXTENSION_SOURCE = atob('Z2g6Um9ja2luQ2hhb3MvU2hpcnUvZXh0ZW5zaW9ucw==')
/** @type {string} */
export const EXAMPLE_EXTENSION_URL = atob('aHR0cHM6Ly9naXRodWIuY29tL1JvY2tpbkNoYW9zL1NoaXJ1L3RyZWUvSEVBRC9leHRlbnNpb25z')
/** @type {string} */
export const AUTHOR_URL = atob('aHR0cHM6Ly9naXRodWIuY29tL1JvY2tpbkNoYW9z')
/** @type {string} */
export const APP_LICENSE_URL = 'https://www.gnu.org/licenses/gpl-3.0.txt'

/**
 * Svelte action that reveals an element with a transition when it scrolls into view.
 *
 * @param {HTMLElement} node The element to observe and reveal
 * @param {Object} [options]
 * @param {number} [options.delay=0] Transition delay in ms, applied via `transitionDelay`
 * @returns {{ destroy?: () => void }}
 */
export function reveal(node, options = {}) {
  const { delay = 0 } = options

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    node.classList.add('is-visible')
    return {}
  }

  node.classList.add('reveal')
  if (delay) node.style.transitionDelay = `${delay}ms`

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible')
          observer.unobserve(node)
        }
      })
    },
    { threshold: 0, rootMargin: '0px 0px 1% 0px' }
  )

  observer.observe(node)

  return {
    destroy() {
      observer.disconnect()
    }
  }
}