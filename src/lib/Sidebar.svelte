<script>
  import { router } from 'svelte-spa-router'
  import { onMount } from 'svelte'

  /** @type {string} */
  const route = router.location

  /** @type {{ sections?: { id: string, label: string }[] }} */
  let { sections = [] } = $props()

  /**
   * Reads the current section id from the URL hash query string.
   *
   * @returns {string | null}
   */
  function getSectionFromHash() {
    return new URLSearchParams(window.location.hash.split('?')[1]).get('section')
  }

  /**
   * Silently updates the URL hash to reflect the target section without triggering router navigation.
   *
   * @param {string} id
   */
  function setSectionHash(id) {
    const destination = `#${route}?section=${id}`
    if (window.location.hash !== destination) history.replaceState(history.state, '', destination)
  }

  /**
   * Scrolls smoothly to the target section and updates the URL.
   *
   * @param {Event} event
   * @param {string} id
   */
  function goToSection(event, id) {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setSectionHash(id)
  }

  onMount(() => {
    const target = getSectionFromHash()
    if (target) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ behavior: 'auto', block: 'start' }))
  })
</script>

<aside class='side-nav'>
  <nav aria-label='Sections'>
    {#each sections as section}
      <a href='#{route}?section={section.id}' onclick={(event) => goToSection(event, section.id)}>{section.label}</a>
    {/each}
  </nav>
</aside>

<style>
  .side-nav {
    position: sticky;
    top: 88px;
    align-self: start;
    max-height: calc(100vh - 110px);
    overflow-y: auto;
  }
  .side-nav nav {
    display: flex;
    flex-direction: column;
    gap: 2px;
    border-left: 2px solid var(--border-soft);
  }
  .side-nav a {
    padding: 8px 16px;
    font-size: 14px;
    color: var(--text-faint);
    border-left: 2px solid transparent;
    margin-left: -2px;
    transition: color .2s var(--ease), border-color .2s var(--ease);
  }
  .side-nav a:hover {
    color: var(--accent);
    border-left-color: var(--accent);
  }

  @media (max-width: 900px) {
    .side-nav {
      display: none;
    }
  }
</style>