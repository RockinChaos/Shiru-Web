<script>
  import Icon, { Windows, Linux, Apple, Android } from '../lib/Icon.svelte'
  import { Download, Copy, Check, ChevronDown } from '@lucide/svelte'
  import { reveal, LATEST_URL, API_LATEST_URL } from '../lib/util.js'
  import DOMPurify from 'dompurify'
  import { marked } from 'marked'
  import { onMount } from 'svelte'

  // TODO: Support downloading nightlies

  // open links from changelog in a new tab
  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A') {
      node.setAttribute('target', '_blank')
      node.setAttribute('rel', 'noopener noreferrer')
    }
  })

  /** @typedef {{ href: string, isScroll: boolean, isFallback: boolean }} RecommendedLink */
  /** @typedef {{ name: string, browser_download_url: string, size: number }} ReleaseAsset */
  /** @typedef {{ label: string, match: string, note: string, autoUpdate?: boolean, fallbackFile: string, fallbackSize: string }} PlatformDownload */
  /** @typedef {{ id: string, name: string, icon: any, iconSize: number, tint: string, description: string, prefix: string, recommendedIndex?: number, downloads: PlatformDownload[], altInstalls?: { label: string, command: string }[] }} Platform */
  /** @typedef {{ version: string, date: string, body: string, assetsByPlatform: Record<string, ReleaseAsset[]> }} Release */

  /** @type {string} */
  const CACHE_KEY = 'shiru-latest'
  /** @type {number} */
  const CACHE_TTL = 5 * 60 * 1_000 // cache results for 5 minutes

  // Fallback content shown until the release loads, or if it fails to load
  /** @type {string} */
  const latestVersion = 'v6.0.0'
  /** @type {string} */
  const releaseDate = new Date('2025-02-23T04:03:17Z').toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
  /** @type {string} */
  const changelogBody = `
- Initial release, your anime backlog just got a permanent home
- Sub and dub tracking added so you never rewatch in the wrong language by accident
- Faster search, because "just one more episode" waits for no one
- Fixed a bug where the seekbar judged you for skipping the opening
- Added offline support for marathon sessions with bad wifi
`

  /** @type {Platform[]} */
  const platforms = [
    {
      id: 'windows',
      name: 'Windows',
      icon: Windows,
      iconSize: 22,
      tint: '#0078d4',
      description: 'Windows 10 & 11 (x64)',
      prefix: 'win',
      recommendedIndex: 0,
      downloads: [
        {
          label: 'Installer',
          match: 'installer.exe',
          note: 'Executable Installer',
          autoUpdate: true,
          fallbackFile: `win-Shiru-latestVersion-installer.exe`,
          fallbackSize: '119 MB'
        },
        {
          label: 'Portable',
          match: 'portable.exe',
          note: 'No installation required',
          fallbackFile: `win-Shiru-latestVersion-portable.exe`,
          fallbackSize: '118 MB'
        }
      ],
      altInstalls: [{ label: 'Winget', command: 'winget install shiru' }]
    },
    {
      id: 'macos',
      name: 'macOS',
      icon: Apple,
      iconSize: 24,
      tint: '#a2aaad',
      description: 'Apple Silicon and Intel',
      prefix: 'mac',
      recommendedIndex: 0,
      downloads: [
        {
          label: '.dmg',
          match: '.dmg',
          note: 'Disk image',
          fallbackFile: `mac-Shiru-latestVersion.dmg`,
          fallbackSize: '232 MB'
        },
        {
          label: '.zip',
          match: '.zip',
          note: 'Zip archive',
          fallbackFile: `mac-Shiru-latestVersion.zip`,
          fallbackSize: '232 MB'
        }
      ]
    },
    {
      id: 'linux',
      name: 'Linux',
      icon: Linux,
      iconSize: 22,
      tint: '#f4bc00',
      description: 'x64',
      prefix: 'linux',
      recommendedIndex: 0,
      downloads: [
        {
          label: 'AppImage',
          match: '.appimage',
          note: 'Universal, runs anywhere',
          autoUpdate: true,
          fallbackFile: `linux-Shiru-latestVersion.AppImage`,
          fallbackSize: '136 MB'
        },
        {
          label: '.deb',
          match: '.deb',
          note: 'Debian, Ubuntu, and derivatives',
          autoUpdate: true,
          fallbackFile: `linux-Shiru-latestVersion.deb`,
          fallbackSize: '115 MB'
        },
        {
          label: '.flatpak',
          match: '.flatpak',
          note: 'Sandboxed package',
          fallbackFile: `linux-Shiru-latestVersion.flatpak`,
          fallbackSize: '105 MB'
        }
      ],
      altInstalls: [
        {
          label: 'AUR (paru)',
          command: 'paru -S shiru'
        },
        {
          label: 'AUR (yay)',
          command: 'yay -S shiru'
        }
      ]
    },
    {
      id: 'android',
      name: 'Android',
      icon: Android,
      iconSize: 20,
      tint: '#3ddc84',
      description: '7.0 (Nougat)+',
      prefix: 'android',
      downloads: [
        {
          label: 'arm64-v8a',
          match: 'arm64-v8a.apk',
          note: 'Most phones since 2017',
          autoUpdate: true,
          fallbackFile: `android-Shiru-latestVersion-arm64-v8a.apk`,
          fallbackSize: '108 MB'
        },
        {
          label: 'armeabi-v7a',
          match: 'armeabi-v7a.apk',
          note: 'Older 32-bit devices',
          autoUpdate: true,
          fallbackFile: `android-Shiru-latestVersion-armeabi-v7a.apk`,
          fallbackSize: '101 MB'
        },
        {
          label: 'universal',
          match: 'universal.apk',
          note: 'Works on any device',
          autoUpdate: true,
          fallbackFile: `android-Shiru-latestVersion-universal.apk`,
          fallbackSize: '270 MB' },
        {
          label: 'x86',
          match: 'x86.apk',
          note: 'Intel devices and emulators',
          autoUpdate: true,
          fallbackFile: `android-Shiru-latestVersion-x86.apk`,
          fallbackSize: '114 MB' }
      ]
    }
  ]

  /** @type {string | null} */
  let detectedId = $state(null)
  /** @type {string | null} */
  let copiedCommand = $state(null)

  /** @type {Platform | null | undefined} */
  let detectedPlatform = $derived(detectedId ? platforms.find(platform => platform.id === detectedId) : null)
  // Android architecture can't be detected reliably, so there is no single recommended... scroll to the platform section instead
  /** @type {PlatformDownload | null} */
  let detectedDownload = $derived(detectedPlatform && (detectedPlatform.recommendedIndex || detectedPlatform.recommendedIndex === 0) ? detectedPlatform.downloads[detectedPlatform.recommendedIndex] : null)
  /** @type {Promise<RecommendedLink>} */
  let recommendedPromise = $derived(detectedPlatform ? resolveRecommended(detectedPlatform, detectedDownload) : Promise.resolve(/** @type {RecommendedLink} */ ({ href: '', isScroll: false, isFallback: true })))

  /**
   * Resolves where the recommended strip should point.
   *
   * @param {Platform} platform
   * @param {PlatformDownload | null} download
   * @returns {Promise<RecommendedLink>}
   */
  async function resolveRecommended(platform, download) {
    if (platform.id === 'android') return { href: '#android', isScroll: true, isFallback: false }
    const release = await releasePromise
    const asset = download ? resolveAsset(platform, download, release.assetsByPlatform) : null
    return { href: asset?.browser_download_url ?? LATEST_URL, isScroll: false, isFallback: !asset?.browser_download_url }
  }

  /**
   * Finds the GitHub release asset matching a platform download's filename suffix.
   *
   * @param {Platform} platform
   * @param {PlatformDownload} download
   * @param {Record<string, ReleaseAsset[]>} assetsByPlatform
   * @returns {ReleaseAsset | null}
   */
  function resolveAsset(platform, download, assetsByPlatform) {
    /** @type {ReleaseAsset[]} */
    const list = assetsByPlatform[platform.id] ?? []
    return list.find((/** @type {ReleaseAsset} */ asset) => asset.name.toLowerCase().includes(download.match)) ?? null
  }

  /**
   * Smoothly scrolls to a platforms card by id.
   *
   * @param {MouseEvent} event
   * @param {string} id
   */
  function scrollToPlatform(event, id) {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  /**
   * @param {number | undefined} bytes
   * @returns {string | null}
   */
  function formatBytes(bytes) {
    if (typeof bytes !== 'number') return null
    const mb = bytes / (1_024 * 1_024)
    return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`
  }

  /**
   * Sanitizes Markdown content by parsing and cleaning HTML.
   *
   * @param {string} body Raw Markdown content
   * @returns {string} Sanitized HTML string
   */
  function sanitize(body) {
    marked.setOptions({ pedantic: false, breaks: true, gfm: true })
    return DOMPurify.sanitize(/** @type {string} */ (marked.parse(body.trim())).trim(), {
      ALLOWED_TAGS: [
        'p', 'br', 'span', 'div',
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'strong', 'em', 'b', 'i', 'u', 's', 'del', 'ins', 'mark',
        'ul', 'ol', 'li',
        'blockquote',
        'code', 'pre',
        'a',
        'img',
        'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
        'hr',
        'details', 'summary',
        'input'
      ],
      ALLOWED_ATTR: [
        'href', 'target', 'rel', 'title',
        'src', 'alt', 'width', 'height',
        'class', 'id',
        'align',
        'type', 'checked', 'disabled'
      ]
    })
  }

  /**
   * Groups release assets by platform id using each platform's filename prefix.
   *
   * @param {ReleaseAsset[]} assets
   * @returns {Record<string, ReleaseAsset[]>}
   */
  function buildAssetsByPlatform(assets) {
    /** @type {Record<string, ReleaseAsset[]>} */
    const map = { windows: [], macos: [], linux: [], android: [] }
    for (const asset of assets) {
      const name = asset.name.toLowerCase()
      const platform = platforms.find((p) => name.startsWith(p.prefix))
      if (platform) map[platform.id].push(asset)
    }
    return map
  }

  /**
   * Copies a shell command to the clipboard and clears the confirmation state after 1.5s.
   *
   * @param {string} command
   */
  function copyCommand(command) {
    navigator.clipboard?.writeText(command)
    copiedCommand = command
    setTimeout(() => {
      if (copiedCommand === command) copiedCommand = null
    }, 1_500)
  }

  /** @type {Record<string, ReleaseAsset[]>} */
  const emptyAssets = { windows: [], macos: [], linux: [], android: [] }

  /**
   * Reads the cached release from localStorage if it's still within CACHE_TTL.
   *
   * @returns {Release | null}
   */
  function getCachedRelease() {
    try {
      const raw = localStorage.getItem(CACHE_KEY)
      if (!raw) return null
      const { timestamp, data } = JSON.parse(raw)
      if (Date.now() - timestamp > CACHE_TTL) return null
      return data
    } catch {
      return null
    }
  }

  /**
   * Save fetched data to cache.
   *
   * @param {Release} data
   * @returns {Release}
   */
  function setCachedRelease(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }))
    } catch {}
    return data
  }

  /**
   * Fetches the latest GitHub release. Resolves to static fallback content on any failure
   * so the UI never shows an error state, just the fallback.
   *
   * @returns {Promise<Release>}
   */
  async function loadRelease() {
    const cached = getCachedRelease()
    if (cached) return cached

    try {
      const res = await fetch(API_LATEST_URL, { headers: { Accept: 'application/vnd.github+json' } })
      if (!res.ok) {
        // noinspection ExceptionCaughtLocallyJS
        throw new Error(`GitHub API responded with ${res.status}`)
      }
      const release = await res.json()

      let date = releaseDate
      try {
        date = new Date(release.published_at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
      } catch {}

      return setCachedRelease({
        version: release.tag_name ?? latestVersion,
        date,
        body: release.body?.trim() ? release.body : changelogBody,
        assetsByPlatform: buildAssetsByPlatform(release.assets ?? [])
      })
    } catch {
      return { version: latestVersion, date: releaseDate, body: changelogBody, assetsByPlatform: emptyAssets }
    }
  }

  /** @type {Promise<Release>} */
  const releasePromise = loadRelease()
  onMount(() => {
    const userAgent = navigator.userAgent

    if (/android/i.test(userAgent)) detectedId = 'android'
    else if (/windows/i.test(userAgent)) detectedId = 'windows'
    else if (/macintosh|mac os x/i.test(userAgent)) detectedId = 'macos'
    else if (/linux/i.test(userAgent)) detectedId = 'linux'
  })
</script>

<svelte:head>
  <title>Download | Shiru</title>
</svelte:head>

<section class='section download-hero'>
  <div class='container'>
    <div class='hero-copy' use:reveal>
      <h1>Download</h1>
      <p class='text-muted'>Always free and open source.</p>
    </div>

    {#if detectedPlatform}
      <div class='recommended-container' use:reveal={{ delay: 80 }}>
        {#await recommendedPromise}
          <span class='recommended-strip disabled'>
            <span class='recommended-icon' style='--tint: {detectedPlatform.tint}'>
              <Icon icon={detectedPlatform.icon} size={18} />
            </span>
            <span class='recommended-text'>
              Recommended for you
              <strong>{detectedPlatform.name} {detectedDownload?.label ?? ''}</strong>
            </span>
            <span class='recommended-download-icon skel-btn'>
              <Download size={14} />
            </span>
          </span>
        {:then { href, isScroll, isFallback }}
          <a
              class='recommended-strip'
              {href}
              target={!isScroll && isFallback ? '_blank' : undefined}
              rel={!isScroll && isFallback ? 'noreferrer' : undefined}
              download={isScroll ? undefined : true}
              onclick={isScroll ? (event) => scrollToPlatform(event, 'android') : undefined}
          >
            <span class='recommended-icon' style='--tint: {detectedPlatform.tint}'>
              <Icon icon={detectedPlatform.icon} size={18} />
            </span>
            <span class='recommended-text'>
              Recommended for you
              <strong>{detectedPlatform.name} {detectedDownload?.label ?? ''}</strong>
            </span>
            <span class='recommended-download-icon'>
              {#if isScroll}
                <ChevronDown size={14} />
              {:else}
                <Download size={14} />
              {/if}
            </span>
          </a>
        {/await}
      </div>
    {/if}
  </div>
</section>

<section class='section download-layout'>
  <div class='container layout-grid'>
    <div class='platforms-col'>
      {#each platforms as platform, index}
        <div class='platform-card card' id={platform.id} style='--tint: {platform.tint}' use:reveal={{ delay: index * 60 }}>
          <div class='platform-title-row'>
            <span class='platform-icon'><Icon icon={platform.icon} size={platform.iconSize} /></span>
            <h2>{platform.name}</h2>
          </div>
          <p class='text-muted platform-desc'>{platform.description}</p>

          <div class='download-list'>
            {#each platform.downloads as download, index}
              <div class='download-row' class:recommended={index === platform.recommendedIndex}>
                <div class='download-info'>
                  <div class='download-label-row'>
                    <span class='download-label'>{download.label}</span>
                    {#if index === platform.recommendedIndex}
                      <span class='download-badge'>Recommended</span>
                    {/if}
                    {#if download.autoUpdate}
                      <span class='download-tag'>Auto-Updates</span>
                    {/if}
                  </div>
                  <span class='download-note text-faint'>{download.note}</span>
                  {#await releasePromise}
                    <span class='download-file mono text-faint skel-text'>{download.fallbackFile.replace('latestVersion', latestVersion)}</span>
                  {:then release}
                    {@const asset = resolveAsset(platform, download, release.assetsByPlatform)}
                    <span class='download-file mono text-faint'>{asset?.name ?? download.fallbackFile.replace('latestVersion', release.version ?? latestVersion)}</span>
                  {/await}
                </div>
                <div class='download-right'>
                  {#await releasePromise}
                    <span class='download-size text-faint mono skel-text'>{download.fallbackSize}</span>
                    <div class='download-download-btn skel-btn'>
                      <Download size={14} />
                      Download
                    </div>
                  {:then release}
                    {@const asset = resolveAsset(platform, download, release.assetsByPlatform)}
                    <span class='download-size text-faint mono'>{formatBytes(asset?.size) ?? download.fallbackSize}</span>
                    <a
                        class='download-download-btn'
                        href={asset?.browser_download_url ?? LATEST_URL}
                        target={asset?.browser_download_url ? undefined : '_blank'}
                        rel={asset?.browser_download_url ? undefined : 'noreferrer'}
                        download
                    >
                      <Download size={14} />
                      Download
                    </a>
                  {/await}
                </div>
              </div>
            {/each}
          </div>

          {#if platform.altInstalls?.length}
            <div class='alt-install'>
              <span class='alt-install-label text-faint'>Also available via</span>
              <div class='alt-install-list'>
                {#each platform.altInstalls as altInstall}
                  <div
                      class='alt-install-row'
                      role='button'
                      tabindex='0'
                      onclick={() => copyCommand(altInstall.command)}
                      onkeydown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        copyCommand(altInstall.command)
                      }
                    }}>
                    <span class='alt-install-name'>{altInstall.label}</span>
                    <span class='alt-install-cmd mono'>{altInstall.command}</span>
                    <span class='alt-install-copy'>
                      {#if copiedCommand === altInstall.command}
                        <Check size={13} />
                      {:else}
                        <Copy size={13} />
                      {/if}
                    </span>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
        </div>
      {/each}
    </div>

    <div class='changelog-col'>
      <div class='changelog-card card' use:reveal>
        <div class='changelog-glow' aria-hidden='true'></div>
        <span class='eyebrow'>Latest Release</span>
        {#await releasePromise}
          <h3 class='changelog-version skel-text'>{latestVersion}</h3>
          <p class='text-faint changelog-date skel-text'>{releaseDate}</p>
          <div class='changelog-body'>
            <h4>What's New</h4>
            <div class='changelog-list text-muted skel-text'>{@html sanitize(changelogBody)}</div>
          </div>
        {:then release}
          <h3 class='changelog-version'>{release.version}</h3>
          <p class='text-faint changelog-date'>{release.date}</p>
          <div class='changelog-body'>
            <h4>What's New</h4>
            <div class='changelog-list text-muted'>{@html sanitize(release.body)}</div>
          </div>
        {/await}
        <div class='changelog-btn-container'>
          <a class='btn btn-primary changelog-btn' href={LATEST_URL}>View Release</a>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .download-hero {
    padding: 64px 0 8px;
  }
  .hero-copy {
    text-align: center;
    max-width: 520px;
    margin: 0 auto;
  }
  .hero-copy h1 {
    font-size: clamp(2.1rem, 4.2vw, 2.9rem);
    margin-bottom: 12px;
  }

  .recommended-strip {
    display: flex;
    align-items: center;
    gap: 14px;
    max-width: 520px;
    margin: 32px auto 0;
    padding: 12px 12px 12px 14px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--bg-elevated);
  }
  .recommended-strip:not(.disabled):hover {
    border-color: var(--accent);
  }
  .recommended-icon {
    flex-shrink: 0;
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--bg);
    color: var(--tint);
  }
  .recommended-text {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1px;
    font-size: 11px;
    color: var(--text-faint);
    text-align: left;
  }
  .recommended-text strong {
    font-size: 14px;
    font-weight: 600;
    color: var(--text, #fff);
  }
  .recommended-download-icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    padding: 8px 16px;
    color: var(--text-light);
  }

  .download-layout {
    padding-top: 40px;
  }
  .layout-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
    align-items: start;
  }

  .platforms-col {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .platform-card {
    position: relative;
    padding: 28px;
    border-color: color-mix(in srgb, var(--tint) 20%, var(--border));
  }

  .platform-title-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .platform-icon {
    display: flex;
    color: var(--tint);
  }
  .platform-title-row h2 {
    font-size: 19px;
  }
  .platform-desc {
    font-size: 14px;
    margin: 4px 0 18px;
  }

  .download-list {
    display: flex;
    flex-direction: column;
  }
  .download-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 13px 4px;
    border-top: 1px solid var(--border);
    min-height: 52px;
  }
  .download-row:first-child {
    border-top: none;
  }
  .download-row.recommended {
    margin: 0 -14px;
    padding: 13px 14px;
    border-top: none;
    border-radius: 12px;
    background: color-mix(in srgb, var(--tint) 8%, transparent);
  }

  .download-info {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }
  .download-label-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
  }
  .download-label {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 14px;
  }
  .download-badge,
  .download-tag {
    flex-shrink: 0;
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: .04em;
    padding: 2px 7px;
    border-radius: 999px;
  }
  .download-badge {
    background: color-mix(in srgb, var(--tint) 18%, transparent);
    color: var(--tint);
  }
  .download-tag {
    background: var(--bg-elevated);
    color: var(--text-faint);
  }
  .download-note {
    font-size: 12px;
  }
  .download-file {
    font-size: 10px;
    opacity: .7;
  }

  .download-right {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .download-size {
    font-size: 11px;
  }
  .download-download-btn {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 9px 16px;
    border-radius: 9px;
    background: var(--bg-elevated);
    border: 1px solid var(--border);
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 12px;
    color: var(--text-muted);
  }
  .download-download-btn:hover {
    border-color: var(--tint);
    color: var(--tint);
  }

  .alt-install {
    margin-top: 14px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
  }
  .alt-install-label {
    display: block;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: .04em;
    margin-bottom: 8px;
  }
  .alt-install-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .alt-install-row {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 8px 10px;
    border-radius: 8px;
    background: var(--bg-elevated);
    border: 1px solid var(--border);
    color: inherit;
    text-align: left;
    cursor: pointer;
  }
  .alt-install-row:hover {
    border-color: var(--tint);
  }
  .alt-install-row:focus-visible {
    outline: 2px solid var(--tint, var(--accent));
    outline-offset: 2px;
  }
  .alt-install-name {
    flex-shrink: 0;
    width: 84px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
  }
  .alt-install-cmd {
    flex: 1;
    font-size: 12px;
    user-select: text;
  }
  .alt-install-copy {
    flex-shrink: 0;
    display: flex;
    color: var(--text-faint);
  }
  .alt-install-row:hover .alt-install-copy {
    color: var(--tint);
  }

  .changelog-col {
    position: sticky;
    top: 88px;
  }
  .changelog-card {
    position: relative;
    overflow: hidden;
    padding: 28px 0 28px 28px;
    display: flex;
    flex-direction: column;
    max-height: calc(95vh - 88px - 24px);
  }
  .changelog-glow {
    position: absolute;
    top: -60px;
    right: -60px;
    width: 200px;
    height: 200px;
    background: radial-gradient(closest-side, var(--accent-soft), transparent 70%);
    pointer-events: none;
  }
  .changelog-version {
    position: relative;
    font-size: 22px;
    margin: 6px 0 0;
  }
  .changelog-date {
    font-size: 12px;
    margin: 4px 0 0;
  }
  .changelog-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    margin-top: 22px;
  }
  .changelog-body h4 {
    font-size: 13px;
    color: var(--text-muted);
    margin-bottom: 10px;
    flex-shrink: 0;
  }
  .changelog-list {
    font-size: 14px;
    line-height: 1.6;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding-right: 28px;
  }
  .changelog-list :global(ul),
  .changelog-list :global(ol) {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-left: 18px;
  }
  .changelog-list :global(li) {
    list-style: disc;
  }
  .changelog-list :global(p) {
    margin-block: .6rem;
  }
  .changelog-list :global(a) {
    color: var(--accent);
    cursor: pointer;
  }
  .changelog-btn {
    display: block;
    width: 100%;
    text-align: center;
    margin-top: 24px;
  }
  .changelog-btn-container {
    display: flex;
    align-items: center;
    margin-right: 28px;
  }

  .skel-text,
  .skel-btn {
    background: linear-gradient(90deg, var(--bg-elevated) 25%, color-mix(in srgb, var(--bg-elevated) 40%, var(--text-faint) 12%) 50%, var(--bg-elevated) 75%);
    background-size: 200% 100%;
    animation: skel-loading 1.6s ease-in-out infinite;
    color: transparent;
    user-select: none;
    pointer-events: none;
    border-color: transparent;
    border-radius: 4px;
  }
  .skel-btn {
    border-radius: 9px !important;
  }
  @keyframes skel-loading {
    0% {
      background-position: 150% 0;
    }
    100% {
      background-position: -50% 0;
    }
  }

  @media (max-width: 900px) {
    .layout-grid {
      grid-template-columns: 1fr;
    }

    .changelog-col {
      position: static;
    }
  }

  @media (max-width: 560px) {
    .recommended-strip {
      flex-wrap: wrap;
      border-radius: 20px;
    }

    .download-row {
      flex-wrap: wrap;
    }
    .download-right {
      width: 100%;
      justify-content: space-between;
    }

    .alt-install-row {
      flex-wrap: wrap;
    }
    .alt-install-name {
      width: auto;
    }
  }
</style>