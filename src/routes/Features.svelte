<script>
  import ExpandableImage from '../lib/ExpandableImage.svelte'
  import Sidebar from '../lib/Sidebar.svelte'
  import { ArrowRight } from '@lucide/svelte'
  import { reveal } from '../lib/util.js'

  /** @type {[string, string][]} */
  const keybinds = [
    ['`', 'Open keybinds editor'],
    ['S', 'Skip opening (seek forward 90s)'],
    ['R', 'Seek backwards 90s'],
    ['→ / ←', 'Seek forward / backward 2 seconds'],
    ['↑ / ↓ / Scroll', 'Increase / decrease volume'],
    ['M', 'Mute'],
    ['C', 'Cycle subtitle tracks'],
    ['F', 'Toggle fullscreen'],
    ['P', 'Toggle Picture-in-Picture'],
    ['N / B', 'Next / previous episode or file'],
    ['O', 'View anime details'],
    ['V', 'Toggle volume limit boost'],
    ['[ / ]', 'Increase / decrease playback speed'],
    ['\\', 'Reset playback speed'],
    ['I', 'Show video stats'],
    ['H', 'Open file manager'],
    [', / Shift+,', 'Subtitle delay −0.1s / −1.0s'],
    ['. / Shift+.', 'Subtitle delay +0.1s / +1.0s']
  ]

  /** @type {{ id: string, label: string }[]} */
  const sections = [
    { id: 'discovery', label: 'Discovery & Library' },
    { id: 'lists', label: 'AniList & MyAnimeList' },
    { id: 'dub-sub', label: 'Dub & Sub Tracking' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'profiles', label: 'Multiple Profiles' },
    { id: 'home', label: 'Customizable Home' },
    { id: 'offline', label: 'Offline Support' },
    { id: 'extensions', label: 'Extensions' },
    { id: 'playback', label: 'Playback' },
    { id: 'subtitles', label: 'Subtitles' },
    { id: 'keybinds', label: 'Keybinds' },
    { id: 'mobile', label: 'Mobile' }
  ]
</script>

<svelte:head>
  <title>Features | Shiru</title>
</svelte:head>

<header class='page-head'>
  <div class='container'>
    <span class='eyebrow'>A Closer Look</span>
    <h1>Features</h1>
    <p class='text-muted'>
      A quick overview of what Shiru offers, from anime discovery and list management to video playback and customization.
    </p>
  </div>
</header>

<div class='container layout'>
  <Sidebar {sections} />

  <div class='content'>
    <section id='discovery' class='doc-section' use:reveal>
      <span class='eyebrow'>Anime Discovery & Library Management</span>
      <h2>Embark on a journey through anime discovery</h2>
      <p class='text-muted'>Seamless integration and advanced filtering redefine your experience.</p>
      <ExpandableImage src='./images/search.webp' alt='Search Page with Filters' wrapClass='large-media' />

      <h3>Find Anything</h3>
      <p class='text-muted'>
        Filter content by name, genre, tags, season, year, format, or status. Search supports
        multiple simultaneous genre and tag selections. Clicking or tapping an active filter
        removes it individually. Prefix a genre or tag with <code>!</code> to exclude it, or
        alt-click (tap-and-hold on mobile) most dropdown selections to exclude them from the
        search. A custom search identifier, <code>*</code>, lets you force-search genres and tags
        that aren't explicitly listed.
      </p>
      <p class='text-muted'>
        Results from your own watch lists are handled locally with fuzzy search support, so a
        typo won't stop you from finding what you're looking for.
      </p>

      <h3>Track Your Progress</h3>
      <div class='split-row episodelist-row'>
        <div class='split-sections'>
          <p class='text-muted'>
            Keep tabs on your watch progress effortlessly. Shiru automatically remembers where you left
            off and resumes playback from the correct episode. Completed episodes are dimmed in feeds
            so you can quickly identify what you have and haven't watched.
          </p>

          <h3>Discover New Series</h3>
          <p class='text-muted'>
            Explore new titles, watch trailers directly in the app, set favorites, add to your lists,
            and browse recommendations and related series. Image search lets you identify anime by
            picture when you can't remember the title.
          </p>
          <div class='previewcard-img'>
            <ExpandableImage src='./images/previewcard.webp' alt='Small Preview Card' />
          </div>
        </div>
        <ExpandableImage src='./images/episodelist.webp' alt='Episode List' />
      </div>

      <h3>See What's Next</h3>
      <p class='text-muted'>
        The airing schedule shows upcoming releases so you never miss a new episode, with a
        Dubbed Audio toggle that swaps sub air times for dub air times on currently airing dubbed
        series. Countdowns update live every minute, and airing series are visually indicated in
        real time.
      </p>
      <ExpandableImage src='./images/schedule.webp' alt='Schedule Page' wrapClass='large-media' />

      <h3>Stay Connected</h3>
      <div class='split-row viewanime-row'>
        <div class='split-sections'>
          <p class='text-muted'>
            Browse sequels, prequels, and side stories organized by release year via the
            <em>Sequels You Missed</em> and <em>Stories You Missed</em> home sections. Jump directly
            between related entries from the anime details view, making it easy to continue a series
            without ever losing your place.
          </p>

          <h3>Content Settings</h3>
          <p class='text-muted'>
            By default, <em>adult</em> and <em>hentai</em> content are hidden to keep the experience
            clean out of the box. Enabling <em>Adult Content</em> in settings unlocks 18+ series across
            search and discovery. Enabling <em>Hentai Content</em> goes a step further by additionally
            including <em>hentai</em>.
          </p>

          <h3>Personalized Search</h3>
          <p class='text-muted'>
            Filters and search state are automatically saved across both the search and schedule pages,
            restoring exactly as you left them when you reopen the app. Use the <strong>Hide My Anime</strong>
            toggle to filter out series already on your lists, or alt-click (tap-and-hold on mobile) to
            flip it and show only your anime.
          </p>
        </div>
        <ExpandableImage src='./images/viewanime.webp' alt='Anime Details Modal' />
      </div>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 30%'></div>

    <section id='lists' class='doc-section' use:reveal>
      <span class='eyebrow'>AniList & MyAnimeList Integration</span>
      <h2>Manage everything without leaving the app</h2>
      <ul class='check-list text-muted'>
        <li>Filter by name, genres, tags, season, year, format, and status</li>
        <li>Built-in list editor to add, update, and remove entries from your lists</li>
        <li>Automatically mark episodes as completed after watching</li>
        <li>Cross-platform list syncing, link AniList and MyAnimeList so progress updates on both simultaneously</li>
        <li>Rate and score anime with proper score calculation for both platforms</li>
        <li>Watch trailers and previews directly in the app</li>
        <li>Explore related anime, recommendations, and side stories</li>
        <li>Image search to find and identify anime by picture</li>
        <li>Preferred title language setting (English or Japanese) if you're not logged into AniList</li>
        <li>Paste AniList or MyAnimeList links directly into the app to instantly open the anime view</li>
      </ul>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 55%'></div>

    <section id='dub-sub' class='doc-section' use:reveal>
      <span class='eyebrow'>Dub & Sub Tracking</span>
      <h2>Never miss a dub</h2>
      <p class='text-muted'>
        Shiru has one of the most thorough dub tracking systems available.
        Each series independently tracks its sub and dub release schedules, with per-episode audio labels showing exactly what is available and when.
      </p>
      <ul class='check-list text-muted'>
        <li>The Prefer Dubs setting hides series from continue watching if your progress matches the latest aired dub and becomes visible automatically when the next dub drops. If your progress exceeds the latest dub, Shiru assumes you are watching subbed and adjusts accordingly</li>
        <li>The search and schedule pages have a Dubbed Audio filter to narrow search to dubbed series only, and swaps the schedule page to dub air times for currently airing dubbed series.</li>
        <li>Dub, Sub, and Hentai release feeds, sorted by newest release</li>
        <li>Separate scheduling for dub and sub notifications, including delayed, indefinitely delayed, and batch release announcements. With Prefer Dubs enabled, notifications are only sent when a dubbed episode is available, falling back to sub only if no dub exists for the series</li>
        <li>Audio labels on cards, episode lists, and the banner showing Dub, Sub, or Dual Audio status</li>
      </ul>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 45%'></div>

    <section id='notifications' class='doc-section' use:reveal>
      <span class='eyebrow'>Notifications</span>
      <h2>Stay in the loop</h2>
      <div class='split-row notifications-row'>
        <ul class='check-list text-muted'>
          <li>Real-time alerts for new sub, dub, and hentai episode releases</li>
          <li>Delayed and indefinitely delayed episode notifications</li>
          <li>Series announcement notifications for upcoming anime</li>
          <li>In-app notification tray that tracks all alerts regardless of system notification settings, with color-coded gradients per series based on your list status for easy at-a-glance tracking</li>
          <li>Notifications auto-marked as read once the relevant episode is watched</li>
          <li>Restrict notifications by list status so you only get alerted for what you care about</li>
          <li>Notification search bar to filter the tray by title</li>
          <li>Action buttons on notifications jump straight to watching or to the anime details</li>
        </ul>
        <ExpandableImage src='./images/notifications.webp' alt='Notifications Modal' />
      </div>

    </section>

    <div class='seekbar-divider section-divider' style='--seek: 60%'></div>

    <section id='profiles' class='doc-section' use:reveal>
      <span class='eyebrow'>Multiple Profiles</span>
      <h2>A profile for every account</h2>
      <ul class='check-list text-muted'>
        <li>Up to 6 profiles, each with its own library, settings, and watch list state</li>
        <li>Optional cross-profile sync, watching on one profile can automatically update linked profiles</li>
        <li>Library state is restored automatically when switching profiles</li>
        <li>Independent Discord Rich Presence per profile, so activity never leaks between them</li>
        <li>Interface settings, home layouts, and preferences are all profile-specific</li>
      </ul>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 25%'></div>

    <section id='home' class='doc-section' use:reveal>
      <span class='eyebrow'>Customizable Home Page</span>
      <h2>Your home page, built from your own queries</h2>
      <ul class='check-list text-muted'>
        <li>Build sections from custom genres, tags, and search queries</li>
        <li>Definable sorting and format options per section</li>
        <li>Built-in sections: Continue Watching, Rewatching, Sequels You Missed, Stories You Missed, Upcoming Next Season, Dub Releases, Sub Releases, Hentai Releases, and more</li>
        <li>Sections update instantly when edited in settings, no restart required</li>
        <li>Drag-scroll support for smooth horizontal browsing on desktop</li>
      </ul>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 70%'></div>

    <section id='offline' class='doc-section' use:reveal>
      <span class='eyebrow'>Offline Support</span>
      <h2>Your library works without a connection</h2>
      <ul class='check-list text-muted'>
        <li>Previously seen media, watch history, and your library remain fully accessible offline</li>
        <li>Local file playback and media resolving work entirely without internet</li>
        <li>Shiru detects AniList outages and falls back to offline mode automatically so you can search, view, play, and check schedules for anything previously loaded</li>
        <li>Cached covers, recommendations, relations, episode lists, and series details</li>
      </ul>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 34%'></div>

    <section id='extensions' class='doc-section' use:reveal>
      <span class='eyebrow'>Extension-Based Content Fetching (Optional)</span>
      <h2>Bring your own content sources</h2>
      <p class='text-muted'>
        Out of the box, Shiru plays files you already have locally. Extensions unlock additional
        fetching for <strong>legally owned media</strong>, such as reaching your own personal media server
        remotely.
      </p>
      <ul class='check-list text-muted'>
        <li>Automatic series and episode detection from file names</li>
        <li>Support for custom RSS feeds and resolution preferences</li>
        <li>Adjustable network speeds</li>
        <li>Parallel extension loading so results appear as each extension finishes rather than waiting on all of them</li>
        <li>Extension results are cached for roughly two minutes for fast re-opens</li>
        <li>Error cards explain why an extension failed to return results</li>
      </ul>
      <a class='btn btn-ghost btn-sm back-link' href='#/extensions'>How to Build or Install Extensions <ArrowRight size='14px' strokeWidth='3'/></a>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 50%'></div>

    <section id='playback' class='doc-section' use:reveal>
      <span class='eyebrow'>Video Playback</span>
      <h2>Fast, flexible, and full-featured</h2>
      <ExpandableImage src='./images/player.webp' alt='Video Player' wrapClass='large-media' />
      <ul class='check-list text-muted'>
        <li>Near-instant local file playback with no transcoding or compression</li>
        <li>Automatic thumbnail generation as files buffer, so timeline scrubbing works even without chapters</li>
        <li>Chapter-aware seekbar with progress indicators, watched highlights, and skippable OP / ED / intro / credits / recap / filler sections</li>
        <li>Filler and recap detection with a one-click skip prompt</li>
        <li>Autoplay next episode with fast transitions</li>
        <li>Multi-audio track support with descriptive labels</li>
        <li>Picture-in-Picture (PiP) mode for multitasking</li>
        <li>Miniplayer with drag, resize, and auto-hide on pause</li>
        <li>Volume boost beyond 100% (desktop)</li>
        <li>External player support on Android and desktop, with progress tracking</li>
        <li>Interface scaling slider for adjusting the size of UI elements</li>
        <li>Extended desktop codec support, including HEVC, DTS, MLP, TrueHD, E-AC3, AC3, and more</li>
      </ul>

      <h3>Video File Manager</h3>
      <p class='text-muted'>Opened from the player with the <code>H</code> key.</p>
      <ul class='check-list text-muted'>
        <li>View all files in your current library grouped by series, sorted by season and episode number</li>
        <li>Manually correct misidentified series names and episode numbers</li>
        <li>Get prompted to fix a file when it fails to identify, instead of failing silently</li>
        <li>Corrections apply immediately, no need to reopen the manager</li>
      </ul>

      <h3>Discord Rich Presence</h3>
      <ul class='check-list text-muted'>
        <li>Shows what you're watching, including title, episode, and live playback progress</li>
        <li>Displays a paused state when playback is paused</li>
        <li>Shows a browsing state when you're navigating without actively watching</li>
        <li>Fully toggleable per profile</li>
      </ul>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 42%'></div>

    <section id='subtitles' class='doc-section' use:reveal>
      <span class='eyebrow'>Subtitle Support</span>
      <h2>Subtitles that just work</h2>
      <div class='split-row subtitle-row'>
        <ul class='check-list text-muted'>
          <li>Softcoded and external subtitles: VTT, SSA, ASS, SUB, TXT</li>
          <li>Per-series subtitle memory, with your preferred track saved and matched automatically across different versions of the same series</li>
          <li>CJK glyph fallback using Noto Sans for missing characters</li>
          <li>Subtitle file selector directly in the player, no copy/paste required</li>
          <li>Fuzzy subtitle track matching by name when language metadata is missing</li>
          <li>Cycle subtitle tracks with a single key (<code>C</code>)</li>
        </ul>
        <div class='subtitle-img'>
          <ExpandableImage src='./images/subtitles.webp' alt='Player Page Subtitles' />
        </div>
      </div>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 65%'></div>

    <section id='keybinds' class='doc-section' use:reveal>
      <span class='eyebrow'>Keybinds</span>
      <h2>Every keybind is remappable</h2>
      <p class='text-muted'>
        Open the keybind editor with the backtick key and drag-and-drop any binding below. Changes
        take effect immediately.
      </p>
      <div class='table-wrap'>
        <table>
          <thead>
            <tr><th>Key</th><th>Action</th></tr>
          </thead>
          <tbody>
            {#each keybinds as [key, action]}
              <tr><td><code>{key}</code></td><td>{action}</td></tr>
            {/each}
          </tbody>
        </table>
      </div>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 55%'></div>

    <section id='mobile' class='doc-section' use:reveal>
      <span class='eyebrow'>Mobile</span>
      <h2>Android is not an afterthought</h2>
      <ul class='check-list text-muted'>
        <li>Full landscape and portrait support with safe-area handling for camera notches</li>
        <li>Immersive fullscreen during playback</li>
        <li>External player integration with progress tracking and battery optimization handling</li>
        <li>Native in-app updater matching the desktop update experience</li>
        <li>Drag-scrollable home sections</li>
        <li>Expandable or scrollable list toggle for relations and recommendations</li>
        <li>Advanced search button to keep the UI clean on small screens</li>
        <li>Exportable, persistent debug logs for troubleshooting</li>
      </ul>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 12%'></div>

    <div class='doc-section' use:reveal>
      <h2>Simple and Intuitive</h2>
      <p class='text-muted'>
        Navigate your library with ease. No complex setups or hidden options. Just fast and reliable playback out of the box.
      </p>
      <ExpandableImage src='./images/simple.webp' alt='Settings and Player Page Keybinds' wrapClass='large-media' />
    </div>
  </div>
</div>

<style>
  .page-head {
    padding: 64px 0 40px;
    border-bottom: 1px solid var(--border-soft);
  }
  .page-head h1 {
    font-size: clamp(2rem, 4vw, 2.7rem);
    margin: 14px 0 14px;
  }
  .page-head p {
    max-width: 640px;
    font-size: 16px;
  }

  .doc-section {
    padding: 20px 0;
    scroll-margin-top: 90px;
  }
  .doc-section h2 {
    font-size: clamp(1.4rem, 2.4vw, 1.8rem);
    margin: 10px 0 14px;
  }
  .doc-section h3 {
    font-size: 17px;
    margin: 28px 0 10px;
  }
  .doc-section p {
    font-size: 15px;
    margin-bottom: 6px;
  }

  .check-list {
    margin: 14px 0 0 !important;
  }

  .table-wrap {
    overflow-x: hidden;
  }
  .table-wrap table {
    table-layout: fixed;
    min-width: 0;
  }
  .table-wrap td,
  .table-wrap th {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .episodelist-row {
    grid-template-columns: minmax(200px, 1fr) minmax(0, 500px);
  }
  .viewanime-row {
    grid-template-columns: minmax(200px, 1fr) minmax(0, 550px);
  }
  .notifications-row {
    grid-template-columns: minmax(260px, 1fr) minmax(0, 500px);
  }
  .subtitle-row {
    grid-template-columns: minmax(200px, 1fr) minmax(0, 200px);
  }

  .split-row {
    display: grid;
    gap: 32px;
  }
  .split-row .check-list {
    margin-top: 0;
  }

  .layout {
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 56px;
    padding: 48px 24px 96px;
  }

  .content {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .previewcard-img {
    justify-self: center;
    margin-top: 12px;
    max-width: 260px;
  }
  .subtitle-img {
    max-width: 200px;
  }

  @media (max-width: 900px) {
    .previewcard-img {
      display: none;
    }
    .split-row {
      grid-template-columns: auto !important;
    }
    .layout {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
</style>