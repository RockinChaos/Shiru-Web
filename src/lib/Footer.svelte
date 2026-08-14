<script>
  import { Handshake, HatGlasses, Newspaper, Rss } from '@lucide/svelte'
  import { AUTHOR_URL, RELEASES_URL, APP_LICENSE_URL } from './util.js'
  import { router } from 'svelte-spa-router'

  /** @type {number} */
  const year = new Date().getFullYear();
  /** @type {{ href: string, label: string, icon: any, external?: true|null }[]} */
  const links = [
    { href: '#/terms', label: 'Terms of Use', icon: Handshake },
    { href: '#/privacy', label: 'Privacy Policy', icon: HatGlasses },
    { href: APP_LICENSE_URL, label: 'License', icon: Newspaper, external: true },
    { href: RELEASES_URL, label: 'Releases', icon: Rss, external: true }
  ]

  /**
   * Returns whether the given href matches the current route.
   *
   * @param {string} href
   * @returns {boolean}
   */
  function isActive(href) {
    const current = router.location
    return !!current && current !== '/' && current !== '#/' && href.slice(1).startsWith(current)
  }
</script>

<footer class='footer'>
  <div class='container inner'>
    <p class='tagline text-muted'>
      A personal anime library manager for watching and tracking your collection in real time.
      Lightweight, powerful, and paws-itively fast.
    </p>

    <nav class='links' aria-label='Secondary'>
      {#each links as link}
        <a href={link.href} class='link' class:active={!link.external ? isActive(link.href) : false} target={link.external ? '_blank' : null} rel={link.external ? 'noreferrer' : null}>
          <span class='icon'><link.icon size='13px' strokeWidth='2.2'/></span>
          {link.label}
        </a>
      {/each}
    </nav>

    <p class='disclaimer text-faint'>
      Shiru does not host, distribute, or provide media content. It is a personal media library manager
      intended solely for organizing, tracking, and playing content you legally own. Users are responsible
      for ensuring their use complies with all applicable copyright laws.
    </p>

    <div class='meta'>
      <span>© {year} Shiru &middot; Licensed under GPLv3 by <a class='meta-muted' href={AUTHOR_URL} target='_blank' rel='noreferrer'>RockinChaos</a></span>
      <span class='mono'>Not affiliated with AniList or MyAnimeList</span>
    </div>
  </div>
</footer>

<style>
  .footer {
    border-top: 1px solid var(--border-soft);
    background: var(--bg-elevated);
  }

  .inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 22px;
    padding: 24px 24px;
  }

  .tagline {
    font-size: 15px;
    line-height: 1.7;
    max-width: 660px;
  }

  .link,
  .icon {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 8px 28px;
  }
  .links a {
    font-size: 12px;
    font-weight: 500;
    color: var(--text-muted);
    transition: color .2s var(--ease);
    position: relative;
    padding: 4px 0;
  }
  .links a::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -3px;
    width: 0;
    height: 2px;
    background: var(--accent);
    border-radius: 2px;
    transition: width .2s var(--ease);
  }
  .links a.active:hover {
    color: var(--text-faint);
  }
  .links a:not(.active):hover,
  .links a.active {
    color: var(--text);
  }
  .links a:hover::after,
  .links a.active::after {
    width: 100%;
  }

  .disclaimer {
    font-size: 12px;
    line-height: 1.6;
    max-width: 660px;
    padding-top: 6px;
    border-top: 1px solid var(--border-soft);
  }

  .meta {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: var(--text-faint);
    padding-top: 4px;
  }
</style>