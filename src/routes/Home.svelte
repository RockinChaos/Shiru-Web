<script>
  import Icon, { Windows, Linux, Apple, Android } from '../lib/Icon.svelte'
  import ExpandableImage from '../lib/ExpandableImage.svelte'
  import { reveal } from '../lib/util.js'

  /** @type {{ eyebrow: string, title: string, body: string, img: string, seek?: number, bodyImg?: string }[]} */
  const showcases = [
    {
      eyebrow: 'Discover',
      title: 'Find anything, including the anime you forgot the name of',
      body: "Explore new titles, watch trailers directly in the app, and browse recommendations and related series. Image search lets you identify anime by picture when you can't remember the title.",
      img: './images/search.webp',
      seek: 50
    },
    {
      eyebrow: 'Stay Organized',
      title: 'Never lose your place',
      body: "Set favorites and add series to your lists. Shiru keeps tabs on your watch progress effortlessly, automatically remembering where you left off and resuming playback from the correct episode. Completed episodes are dimmed in feeds, so you can quickly spot what you have and haven't watched.",
      bodyImg: './images/previewcard.webp',
      img: './images/episodelist.webp',
      seek: 25
    },
    {
      eyebrow: 'Schedule',
      title: 'Know what airs next, in the audio you actually watch',
      body: 'Every upcoming release with a live countdown, and a Dubbed Audio toggle that swaps sub air times for dub air times on currently-airing dubbed series.',
      img: './images/schedule.webp',
      seek: 68
    },
    {
      eyebrow: 'Dub & Sub Tracking',
      title: "Watch your way. Get notified, no guesswork.",
      body: 'Every series tracks its sub and dub releases independently, with per-episode audio labels and Dub & Sub release feeds. Turn on Prefer Dubs and Shiru will hide series from Continue Watching until the next dubbed episode lands, falling back to sub automatically if no dub exists or if you are watching ahead of the dubbed release.\n\nYou can get real-time notifications for sub/dub/hentai/batch releases, delayed episodes, indefinitely delayed episodes, and upcoming series announcements. All tracked in a fully featured notification modal that works regardless of your system notification settings and marks itself read as you watch.',
      img: './images/notifications.webp',
      seek: 40
    },
    {
      eyebrow: 'Playback',
      title: 'Your files, played instantly. No transcoding, no compression',
      body: 'A chapter-aware seekbar lets you skip OP, ED, recap, and filler sections. Thumbnails generate automatically as the file buffers, subtitle preferences are remembered per series, and every keybind can be remapped with a drag-and-drop editor. Need it louder? Volume boosts past 100%.',
      img: './images/player.webp'
    }
  ]

  /** @type {{ title: string, description: string }[]} */
  const features = [
    {
      title: 'Multiple profiles',
      description: 'Up to 6 separate libraries and watch lists, with optional cross-profile sync.'
    },
    {
      title: 'Offline support',
      description: 'Your library, history, and cached details stay available and playable without a connection.'
    },
    {
      title: 'Custom home page',
      description: 'Build sections from your own genre, tag, and search queries, with definable sorting per section.'
    },
    {
      title: 'Video file manager',
      description: 'Fix a misidentified series or episode number in a couple of clicks, right from the player.'
    },
    {
      title: 'Extension support',
      description: 'Bring your own content sources, like a personal media server, straight into the app.'
    },
    {
      title: 'AniList & MyAnimeList',
      description: 'Login support for both platforms, with a built-in list editor, automatic episode tracking, and cross-platform list syncing.'
    }
  ]

  /** @type {{ name: string, note: string, icon: any, size: number }[]} */
  const platforms = [
    {
      name: 'Windows',
      note: '.exe installer / portable',
      icon: Windows,
      size: 32
    },
    {
      name: 'Linux',
      note: 'AppImage / .deb / Flatpak',
      icon: Linux,
      size: 32
    },
    {
      name: 'macOS',
      note: 'Apple Silicon & Intel',
      icon: Apple,
      size: 36
    },
    {
      name: 'Android',
      note: '7.0 (Nougat)+',
      icon: Android,
      size: 28
    }
  ]
</script>

<section class='hero'>
  <div class='hero-glow' aria-hidden='true'></div>
  <div class='container hero-inner'>
    <div class='hero-copy' use:reveal>
      <h1>
        Find it.
        <span class='accent-text'>Track it.</span>
        Watch it.
      </h1>
      <p class='hero-description'>
        Shiru is your personal anime library manager, built to discover new series, track your
        progress, and watch your files instantly, with full native performance and no transcoding.
        Get notified for both sub and dub releases, and watch offline, on desktop or in your pocket.
      </p>
    </div>
    <ExpandableImage src='./images/app.webp' alt='Shiru' wrapClass='hero-shot' revealOptions={{ delay: 120 }}  />
  </div>
</section>

<section class='section showcases'>
  <div class='container'>
    {#each showcases as showcase, index}
      <div class='showcase' class:reverse={index % 2 === 1} use:reveal>
        <div class='showcase-copy'>
          <span class='eyebrow'>{showcase.eyebrow}</span>
          <h2>{showcase.title}</h2>
          <p class='text-muted'>{showcase.body}</p>
          {#if showcase.bodyImg}
            <div class='body-img'>
              <ExpandableImage src={showcase.bodyImg} alt={showcase.title} wrapClass='showcase-media' />
            </div>
          {/if}
        </div>
        <ExpandableImage src={showcase.img} alt={showcase.title} wrapClass='showcase-media' />
      </div>
      {#if index < showcases.length - 1}
        <div class='seekbar-divider section-divider' style='--seek: {showcase.seek}%'></div>
      {/if}
    {/each}
  </div>
</section>

<section class='section grid-section'>
  <div class='container'>
    <div class='section-head' use:reveal>
      <span class='eyebrow'>Small Things, Big Difference</span>
      <h2>Built for how you actually use it</h2>
      <p class='text-muted'>A handful of features that quietly make everyday use better.</p>
    </div>
    <div class='feature-grid'>
      {#each features as feature, index}
        <div class='feature-card card' use:reveal={{ delay: index * 60 }}>
          <span class='mono index'>{String(index + 1).padStart(2, '0')}</span>
          <h3>{feature.title}</h3>
          <p class='text-muted'>{feature.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class='section platforms' id='download'>
  <div class='container'>
    <div class='section-head center' use:reveal>
      <span class='eyebrow'>Get Shiru</span>
      <h2>One app, every screen you actually use</h2>
      <p class='text-muted'>Free, open source, and updated regularly. Pick your platform.</p>
    </div>
    <div class='platform-grid'>
      {#each platforms as platform, index}
        <a class='platform-card card' href='#/download' use:reveal={{ delay: index * 70 }}>
          <div class='platform-icon'>
            <Icon icon={platform.icon} size={platform.size} />
          </div>
          <div class='platform-name'>{platform.name}</div>
          <div class='platform-note text-faint mono'>{platform.note}</div>
        </a>
      {/each}
    </div>
  </div>
</section>

<section class='section closing'>
  <div class='container closing-inner' use:reveal>
    <h2>Your library is already yours</h2>
    <p class='text-muted'>One app for discovering, tracking, and watching. Shiru just makes it fast.</p>
    <a class='btn btn-ghost' href='#/faq'>Read the FAQ</a>
  </div>
</section>

<style>
  .hero {
    position: relative;
    padding: 72px 0 40px;
    overflow: hidden;
  }
  .hero-glow {
    position: absolute;
    top: -220px;
    left: 50%;
    transform: translateX(-50%);
    width: 900px;
    height: 560px;
    background: radial-gradient(closest-side, var(--accent-soft), transparent 70%);
    filter: blur(10px);
    pointer-events: none;
    z-index: 0;
  }
  .hero-inner {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 35px;
  }
  .hero-copy {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 980px;
    margin: 0 32px;
  }
  .hero-copy h1 {
    font-size: clamp(2.4rem, 4.6vw, 3.5rem);
    margin-bottom: 22px;
  }
  .hero-description {
    font-size: 17px;
    color: var(--text-muted);
  }

  .accent-text {
    background: linear-gradient(120deg, var(--accent), var(--accent-deep));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .showcase {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    align-items: center;
    padding: 30px 0;
  }
  .showcase.reverse {
    direction: rtl;
  }
  .showcase.reverse > * {
    direction: ltr;
  }
  .showcase h2 {
    font-size: clamp(1.5rem, 2.6vw, 2rem);
    margin: 14px 0 16px;
  }
  .showcase p {
    font-size: 15px;
    line-height: 1.7;
    white-space: pre-line;
  }
  .body-img {
    width: 50%;
    margin: 35px auto 0;
  }

  .section-head {
    max-width: 620px;
    margin-bottom: 48px;
  }
  .section-head.center {
    margin-left: auto;
    margin-right: auto;
    text-align: center;
  }
  .section-head h2 {
    font-size: clamp(1.6rem, 3vw, 2.1rem);
    margin: 14px 0 12px;
  }

  .feature-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
  .feature-card {
    padding: 26px;
    position: relative;
  }
  .feature-card:hover {
    border-color: var(--accent);
    transform: translateY(-3px);
  }
  .feature-card .index {
    color: var(--text-faint);
    font-size: 12px;
  }
  .feature-card h3 {
    font-size: 17px;
    margin: 12px 0 8px;
  }
  .feature-card p {
    font-size: 14px;
  }

  .platform-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }
  .platform-card {
    padding: 30px 20px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  .platform-card:hover {
    border-color: var(--accent);
    transform: translateY(-3px);
  }
  .platform-icon {
    width: 54px;
    height: 54px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    background: var(--bg-elevated);
    color: var(--accent);
    margin-bottom: 10px;
  }
  .platform-name {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 16px;
  }
  .platform-note {
    font-size: 12px;
  }

  .closing {
    text-align: center;
  }
  .closing-inner h2 {
    font-size: clamp(1.7rem, 3.4vw, 2.4rem);
    max-width: 680px;
    margin: 0 auto 16px;
  }
  .closing-inner p {
    max-width: 480px;
    margin: 0 auto 28px;
  }

  @media (max-width: 980px) {
    .showcase,
    .showcase.reverse {
      grid-template-columns: 1fr;
      direction: ltr;
    }

    .body-img {
      display: none;
    }

    .feature-grid {
      grid-template-columns: 1fr 1fr;
    }

    .platform-grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 560px) {
    .feature-grid {
      grid-template-columns: 1fr;
    }

    .platform-grid {
      grid-template-columns: 1fr 1fr;
    }
  }
</style>