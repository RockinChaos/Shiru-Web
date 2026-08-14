<script>
  import { Sparkles, Puzzle, CircleQuestionMark, Menu, X, Download } from '@lucide/svelte'
  import { GITHUB_URL, GITLAB_URL, CODEBERG_URL } from './util.js'
  import Icon, { Github, Gitlab, Codeberg } from './Icon.svelte'
  import ThemeToggle from './ThemeToggle.svelte'
  import { router } from 'svelte-spa-router'
  import { slide } from 'svelte/transition'
  import { onMount } from 'svelte'

  /** @type {{ href: string, label: string, icon: any }[]} */
  const links = [
    { href: '#/features', label: 'Features', icon: Sparkles },
    { href: '#/extensions', label: 'Extensions', icon: Puzzle },
    { href: '#/faq', label: 'FAQ', icon: CircleQuestionMark }
  ]

  /** @type {boolean} */
  let mobileMenu = $state(false)

  /** Closes the mobile menu. */
  export function closeMenu() {
    mobileMenu = false
  }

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

  onMount(() => {
    window.addEventListener('hashchange', closeMenu)
    return () => window.removeEventListener('hashchange', closeMenu)
  })
</script>

<header class='nav'>
  <div class='container nav-inner'>
    <a href='#/' class='brand'>
      <img src='./images/logo_filled.png' alt='Shiru search page with filters' />
    </a>

    <nav class='links' aria-label='Primary'>
      {#each links as link}
        <a href={link.href} class='link' class:active={isActive(link.href)}>
          <span class='icon'><link.icon size='15px' strokeWidth='2.2'/></span>
          {link.label}
        </a>
      {/each}
    </nav>

    <div class='actions'>
      <a
        class='icon-link'
        href={GITHUB_URL}
        target='_blank'
        rel='noreferrer'
        aria-label='View on GitHub'
        title='View on GitHub'
      >
        <Icon icon={Github} size={24} />
      </a>
      <a
          class='icon-link gitlab-btn'
          href={GITLAB_URL}
          target='_blank'
          rel='noreferrer'
          aria-label='View on GitLab'
          title='View on GitLab'
      >
        <Icon icon={Gitlab} size={24} />
      </a>
      <a
          class='icon-link codeberg-btn'
          href={CODEBERG_URL}
          target='_blank'
          rel='noreferrer'
          aria-label='View on Codeberg'
          title='View on Codeberg'
      >
        <Icon icon={Codeberg} size={24} />
      </a>
      <a class='icon-link mobile-download-btn' href='#/download' aria-label='Download' title='Download' class:active={isActive('#/download')}>
        <Download size={20} strokeWidth={2} />
      </a>
      <ThemeToggle />
      <a class='btn btn-primary btn-sm download-btn' href='#/download' class:active={isActive('#/download')}>
        Download
      </a>
      <button class='burger' aria-label='Toggle menu' aria-expanded={mobileMenu} onclick={() => (mobileMenu = !mobileMenu)} class:active={links.some(link => isActive(link.href))}>
        {#if mobileMenu}
          <X size='22px' strokeWidth='2'/>
        {:else}
          <Menu size='18px' strokeWidth='2'/>
        {/if}
      </button>
    </div>
  </div>

  {#if mobileMenu}
    <div class='links mobile-menu' transition:slide={{ duration: 150 }}>
      {#each links as link}
        <a href={link.href} class='link' class:active={isActive(link.href)}>
          <span class='link icon'><link.icon size='15px' strokeWidth='2.2'/></span>{link.label}
        </a>
      {/each}
    </div>
  {/if}
</header>

<style>
  .nav {
    position: sticky;
    top: 0;
    z-index: 90;
    backdrop-filter: blur(14px) saturate(140%);
    background: color-mix(in srgb, var(--bg) 78%, transparent);
    border-bottom: 1px solid var(--border-soft);
  }
  .nav-inner {
    height: 68px;
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .brand {
    margin-right: auto;
    width: 100px;
    height: 50px;
  }
  .icon {
    margin-bottom: 2px;
  }

  .link,
  .icon {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .links {
    display: flex;
    align-items: center;
    gap: 28px;
  }
  .links a {
    font-size: 14px;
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

  .actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .icon-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: var(--text-muted);
    transition: color .2s var(--ease);
  }

  .link:hover,
  .burger:hover,
  .burger.active,
  .icon-link:hover,
  .icon-link.active {
    color: var(--accent);
  }

  .download-btn {
    margin-left: 4px;
  }
  .download-btn.active {
    outline: 2px solid var(--accent-deep);
    outline-offset: 1px;
  }

  .burger {
    display: none;
    width: 38px;
    height: 38px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: var(--bg-elevated);
    color: var(--text);
  }
  .mobile-menu {
    display: none;
  }
  .mobile-download-btn {
    display: none;
  }

  @media (max-width: 456px) {
    .gitlab-btn, .codeberg-btn {
      display: none;
    }
  }

  @media (max-width: 860px) {
    .links {
      display: none;
    }

    .download-btn {
      display: none;
    }

    .burger {
      display: inline-flex;
    }
    .mobile-menu a:last-child {
      border-bottom: none;
    }
    .mobile-menu {
      display: grid;
      grid-template-columns: max-content;
      padding: 8px 24px;
      border-top: 1px solid var(--border-soft);
      gap: 4px;
    }
    .mobile-menu a {
      padding: 12px 4px;
      font-size: 15px;
      font-weight: 500;
      color: var(--text-muted);
      border-bottom: 1px solid var(--border-soft);
    }
    .mobile-download-btn {
      display: inline-flex;
      border: 1px solid var(--border);
      background: var(--bg-elevated);
      color: var(--text-muted);
      transition: color .2s var(--ease), border-color .2s var(--ease);
    }
    .mobile-download-btn:hover,
    .burger:hover {
      color: var(--accent);
      border-color: var(--accent);
    }
  }
</style>
