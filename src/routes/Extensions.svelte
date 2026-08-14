<script>
  import { reveal, DUMMY_EXTENSION_SOURCE, EXAMPLE_EXTENSION_URL } from '../lib/util.js'
  import ExpandableImage from '../lib/ExpandableImage.svelte'
  import Accordion from '../lib/Accordion.svelte'
  import Sidebar from '../lib/Sidebar.svelte'

  /** @type {string} */
  const manifestExample = `
[
  {
    "id": "my-extension",
    "name": "My Extension",
    "version": "0.0.1",
    "main": "sources/my-extension",
    "update": "gh:username/repo",
    "type": "torrent",
    "speed": "fast",
    "accuracy": "high",
    "regions": ["US", "GB"],
    "description": "Connects to my personal media server.",
    "icon": "iVBORw0KGgoAAAANS..."
  }
]`

  /** @type {string} */
  const repoExample = `
[
  { "main": "gh:username/repo/extension-one" },
  { "main": "gh:username/repo/extension-two" }
]`

  /** @type {string} */
  const classExample = `
import AbstractSource from './abstract.js'

export default new class MySource extends AbstractSource {
  url = 'https://your-source-url.com'

  async single(options) {
    // Return results for a single episode.
  }

  async batch(options) {
    // Return results for a full batch or season.
  }

  async movie(options) {
    // Return results for a movie. If your source can't tell movies
    // from episodes apart, return [] and rely on single() instead.
  }

  async validate() {
    // Return true if the source is reachable.
    return (await fetch(this.url))?.ok
  }
}()`

  /** @type {string} */
  const mirrorExample = `
async validate() {
  const mirrors = ['https://primary.example.com', 'https://backup.example.com']
  for (const mirror of mirrors) {
    if ((await fetch(mirror))?.ok) {
      this.url = mirror
      return true
    }
  }
  return false
}`

  /** @type {[string, string, string][]} */
  const sourceConfigFields = [
    ['id', 'string', 'Unique identifier for the extension. The more unique, the better'],
    ['name', 'string', 'Display name shown in the UI'],
    ['version', 'string', 'Semantic version, e.g. <code>0.0.1</code>'],
    ['main', 'string', 'Path to the extension module, relative to the manifest. Supports <code>gh:</code>, <code>npm:</code>, or a direct URL'],
    ['update', 'string', 'Path to the manifest used for update checks. Supports <code>gh:</code> and <code>npm:</code> prefixes'],
    ['nsfw', 'boolean?', 'Set <code>true</code> if the source may return NSFW results, e.g. hentai'],
    ['unregulated', 'boolean?', 'Set <code>true</code> if the source allows anonymous or unregistered uploads, which increases security risk'],
    ['type', "'torrent'", 'Source type. Currently only <code>torrent</code> is supported'],
    ['speed', "'fast' | 'moderate' | 'slow'?", "Estimated average fetch speed across user locations. Don't factor in your own location"],
    ['accuracy', "'high' | 'medium' | 'low'?", 'Likelihood that results match the requested series. Use <code>high</code> only for guaranteed matches'],
    ['regions', 'ServerLocations[]?', 'ISO 3166-1 alpha-2 country codes for the server node locations'],
    ['deprecated', 'boolean?', 'Set <code>true</code> when an extension is no longer maintained or its source has shut down'],
    ['description', 'string?', 'Short description shown in the UI. Markdown and basic HTML are supported'],
    ['icon', 'string?', 'Raw base64-encoded image (no prefix) or a URL. Base64 is recommended']
  ]

  /** @type {[string, string, string][]} */
  const repoConfigFields = [
    ['main', 'string', 'Path to the extension source. Supports <code>gh:username/repo/path</code>, <code>npm:package-name</code>, or a direct URL']
  ]

  /** @type {[string, string, string][]} */
  const optionFields = [
    ['anilistId', 'number', 'AniList anime ID'],
    ['media', 'object', 'Full AniList media entry for the requested series'],
    ['mappingsA', 'object?', 'Anime-level cross-platform mapping data (AniDB, TVDB, IMDB, MVDB). Not always present'],
    ['mappingsE', 'object?', 'Episode-level mapping data. Not always present'],
    ['anidbAid', 'number?', 'AniDB anime ID, not always present'],
    ['anidbEid', 'number?', 'AniDB episode ID, not always present'],
    ['tvdbAid', 'number?', 'TVDB series ID, not always present'],
    ['tvdbEid', 'number?', 'TVDB episode ID, not always present'],
    ['imdbAid', 'string?', 'IMDB ID. Not always present'],
    ['mvdbAid', 'number?', 'TheMovieDB ID. Not always present'],
    ['titles', 'string[]', 'All known titles and alternative titles for the anime'],
    ['season', 'number?', 'Season number derived from episode mapping data. Not always present'],
    ['episode', 'number?', 'Episode number to search for. Not present for movies'],
    ['beforeSeason', 'number?', 'The season number that was aired <strong>after</strong> this "season", not always present'],
    ['afterSeason', 'number?', 'The season number that was aired <strong>before</strong> this "season", not always present'],
    ['absoluteEpisode', 'number?', 'Absolute episode number across all seasons. Falls back to the mapped episode number'],
    ['beforeEpisode', 'number?', 'The episode number that was aired <strong>after</strong> this "episode", not always present'],
    ['afterEpisode', 'number?', 'The episode number that was aired <strong>before</strong> this "episode", not always present'],
    ['episodeCount', 'number?', 'Total episode count. Not always present'],
    ['resolution', "'2160'|'1080'|'720'|'540'|'480'|''", 'Preferred video resolution. Empty string means any'],
    ['exclusions', 'string[]', 'Keywords to exclude, e.g. unsupported codecs. Empty when an external player is enabled'],
    ['isAndroid', 'boolean', 'Whether the client is running on Android, which may affect supported formats or behavior']
  ]

  /** @type {[string, string, string][]} */
  const resultFields = [
    ['title', 'string', 'Content title. May represent multiple files in a batch'],
    ['link', 'string', 'Direct <code>https://</code> link to a content file, or a <code>magnet:</code> URI'],
    ['id', 'number?', 'Optional source-specific ID'],
    ['seeders', 'number', 'Number of seeders'],
    ['leechers', 'number', 'Number of leechers'],
    ['downloads', 'number', 'Total download count'],
    ['accuracy', "'high'|'medium'|'low'?", 'Confidence that this result matches the requested episode'],
    ['hash', 'string', '<strong>Required</strong>. Info hash for the content'],
    ['size', 'number', 'File size in bytes'],
    ['date', 'Date', 'Upload date'],
    ['type', "'batch'|'best'|'alt'?", "Result classification. <code>best</code> and <code>alt</code> indicate relative quality ranking"]
  ]

  /** @type {{ label: string, body: string }[]} */
  const faqs = [
    {
      label: 'What are extensions?',
      body: 'Extensions are JavaScript modules that connect Shiru to external content sources you control. Out of the box, Shiru plays files you already have locally. Extensions extend this by allowing Shiru to fetch content from sources like your own personal media server, making your library accessible from anywhere.',
    },
    {
      label: 'What extensions are there? How do I make one?',
      body: "Shiru doesn't ship, recommend, or maintain a curated extension list, it's a bring-your-own-content app. Everything you need to build your own extension is documented <a class='meta' href='#/extensions?section=developing'>below</a>.",
    },
    {
      label: 'Can I disable an extension without removing it?',
      body: "Yes. Toggle it from <code>Settings → Extensions</code>. Disabled extensions won't be queried or validated, but will automatically update and stay configured for easy re-enabling later.",
    },
    {
      label: 'Why does a fresh install or reset have no working sources?',
      body: 'A clean install ships with zero extension sources configured. The app will not search for or find results until at least one source is added. Add one manually in <code>Settings → Extensions → Sources</code> to get started. And no, we will not provide you any sources.',
    },
    {
      label: 'Why am I seeing extension errors?',
      body: 'Errors like <em>"Initialization has failed"</em>, <em>"Failed to load extension"</em>, <em>"Validation has failed"</em>, or <em>"The content source appears to be unreachable"</em> almost always mean the third-party source itself is down, not that Shiru is broken. Extension repositories are external and can break independently of the app.<br/><br/>You can view the failed extension in <code>Settings → Extensions</code> and click or tap the red triangle to reattempt validation, disabling and re-enabling the extension will also have the same effect.',
    }
  ]

  /** @type {{ id: string, label: string }[]} */
  const sections = [
    { id: 'adding', label: 'Adding & Managing' },
    { id: 'recovery', label: 'Recovery & Troubleshooting' },
    { id: 'developing', label: 'Developing Extensions' }
  ]

  /** @type {{ id: number | null, index: number }} */
  let sharedWith = $state({ id: null, index: -1 })
</script>

<svelte:head>
  <title>Extensions | Shiru</title>
</svelte:head>

<header class='page-head'>
  <div class='container'>
    <span class='eyebrow'>Bring Your Own Content</span>
    <h1>Extensions</h1>
    <p class='text-muted'>
      Extensions allow you to bring your own content sources into Shiru, such as a personal media server
      or any other legally owned media you host yourself.
    </p>
    <p class='text-muted'>
      Shiru does not provide extensions, and the maintainers cannot provide you sources.
      <strong>Please do not ask</strong>.
    </p>
  </div>
</header>

<div class='container layout'>
  <Sidebar {sections} />

  <div class='content'>
    <section id='adding' class='doc-section' use:reveal>
      <div class='narrow'>
        <h2>Adding & Managing Extensions</h2>
        <p class='text-muted'>
          Manage extension sources from <strong>Settings → Extensions → Sources</strong>. A source
          points to an <code>index.json</code> manifest describing one or more extensions, and can be
          added three ways:
        </p>
        <ul class='check-list text-muted'>
          <li><strong>Direct URL</strong> &mdash; a full URL to an <code>index.json</code>, e.g. <code>https://example.com/index.json</code></li>
          <li><strong>GitHub</strong> &mdash; <code>gh:username/repo</code> or <code>gh:username/repo/path</code> if the manifest lives in a subdirectory</li>
          <li><strong>npm</strong> &mdash; <code>npm:package-name</code></li>
        </ul>
        <ExpandableImage src='./images/dummyextension.webp' alt='Dummy Extension' wrapClass='large-media' />
        <p class='text-muted'>
          Shiru imports every extension a source provides automatically (unless the manifest is a
          repository), and you can individually disable ones you don't want. Extensions tagged NSFW
          stay hidden until <strong>Settings → Interface → Adult Content</strong> is set to <em>Adult</em> or
          <em>Hentai</em>.
        </p>

        <h3>Extension Repositories</h3>
        <p class='text-muted'>
          A single source can describe multiple extensions through an <code>index.json</code> array,
          giving you an <em>Available Sources</em> dropdown to pick individual extension sources from:
        </p>
        <pre class='code-block'>{repoExample}</pre>
        <p class='text-muted'>
          Adding <code>gh:username/repo</code> as a source imports the repository's index automatically,
          but won't download the extensions inside it, you choose which ones to add.
        </p>
      </div>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 48%'></div>

    <section id='recovery' class='doc-section' use:reveal>
      <div class='narrow'>
        <h2>Recovery & Troubleshooting</h2>
        <div>
          <Accordion items={faqs} startOpen={0} {sharedWith} />
        </div>

        <h3>Where Extension State Is Stored</h3>
        <p class='text-muted'>
          Extension and source configuration are persisted in IndexedDB, not a plain JSON file. The
          relevant location is:
        </p>
        <ul class='check-list text-muted'>
          <li><strong>Database:</strong> <code>default</code>, or your AniList/MyAnimeList user ID if logged in</li>
          <li><strong>Object store:</strong> <code>general</code></li>
          <li><strong>Key:</strong> <code>settings</code></li>
        </ul>
        <p class='text-muted'>Relevant settings keys within that record:</p>
        <div class='table-wrap'>
          <table>
            <thead><tr><th>Key</th><th>Description</th></tr></thead>
            <tbody>
            <tr><td><code>sourcesNew</code></td><td>Where each extension source manifest is stored.</td></tr>
            <tr><td><code>extensionsNew</code></td><td>Where each extensions enabled state is stored, and any settings specified for it.</td></tr>
            <tr><td><code>extensionSources</code></td><td>Where each repository source manifest is stored.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Safe Reset Path</h3>
        <p class='text-muted'>If you need to fully reset Shiru's state:</p>
        <ol class='steps text-muted'>
          <li>Close Shiru completely.</li>
          <li> Delete the Shiru data directory for your platform:
            <ul class='steps text-muted'>
              <li><strong>Windows:</strong> <code>%APPDATA%\Shiru</code></li>
              <li><strong>Linux:</strong> <code>~/.config/Shiru</code></li>
              <li><strong>macOS:</strong> <code>~/Library/Application Support/Shiru</code></li>
              <li><strong>Android:</strong> Go to <strong>Settings → Apps → Shiru</strong> and tap <strong>Clear Data</strong></li>
            </ul>
          </li>
          <li>Start Shiru again; it will recreate a clean data directory.</li>
          <li>Re-add your extension sources via <strong>Settings → Extensions → Sources</strong>.</li>
        </ol>
        <p class='text-muted'>
          Note that the above steps are destructive and not always necessary, try resetting caches and settings in
          <strong>Settings → App</strong> first. Any configured sources will need to be re-added manually either way.
        </p>
      </div>
    </section>

    <div class='seekbar-divider section-divider' style='--seek: 62%'></div>

    <section id='developing' class='doc-section' use:reveal>
      <div class='narrow'>
        <h2>Developing Extensions</h2>
        <p class='text-muted'>
          Extensions are JavaScript modules that run in an isolated
          <a class='meta' href='https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API' target='_blank' rel='noreferrer'>Web Worker</a>.
          Any data you fetch must be <strong>CORS-enabled</strong>. Type definitions, the abstract base class, and a full reference
          implementation live at <a class='meta' href={EXAMPLE_EXTENSION_URL} target='_blank' rel='noreferrer'>available here</a>.
        </p>
        <p class='text-muted'>
          Extensions load in parallel, so results appear as each one finishes rather than waiting on
          all of them. Results are cached for roughly two minutes, so re-opening the search modal
          won't trigger another full fetch.
        </p>

        <h3>Structure</h3>
        <ul class='check-list text-muted'>
          <li><code>index.json</code> &mdash; the manifest describing your extension(s)</li>
          <li><code>sources/your-extension.js</code> &mdash; the extension logic, extending <code>AbstractSource</code></li>
          <li><code>index.d.ts</code> &mdash; optional but recommended type definitions for IDE support</li>
        </ul>
        <p class='text-muted'>
          During development you can point a source directly at a local <code>index.json</code> file
          path instead of a URL, or load the official reference extension with
          <code>{DUMMY_EXTENSION_SOURCE}</code> to see everything work end to end.
        </p>
        <ExpandableImage src='./images/extensionsource.webp' alt='Extension Source Example' wrapClass='large-media' />

        <h3>Hosting on the Web</h3>
        <p class='text-muted'>
          Extensions must be served as ESM-compatible JavaScript. If yours is a plain <code>.js</code>
          file or npm package, <a class='meta' href='https://esm.sh' target='_blank' rel='noreferrer'>esm.sh</a>
          can serve it without a build step, and both <code>gh:</code> and <code>npm:</code> prefixes
          resolve through it automatically:
        </p>
        <pre class='code-block'>https://esm.sh/gh/username/repo/my-extension</pre>
        <p class='text-muted'>
          Pointing at a raw URL instead? Make sure your server responds with
          <code>Content-Type: application/javascript</code> and the right CORS headers.
        </p>

        <h3>Manifest (index.json)</h3>
        <p class='text-muted'>Each SourceConfig entry describes one extension. A minimal example:</p>
        <pre class='code-block'>{manifestExample}</pre>

        <h3>SourceConfig Fields</h3>
        <div class='table-wrap'>
          <table>
            <thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
            {#each sourceConfigFields as [field, type, description]}
              <tr><td><code>{field}</code></td><td class='mono type-col'>{type}</td><td>{@html description}</td></tr>
            {/each}
            </tbody>
          </table>
        </div>

        <h3>RepositoryConfig Fields</h3>
        <p class='text-muted'>
          If your <code>index.json</code> acts as a repository, a list of pointers to other
          extension sources rather than extensions themselves, each entry only needs:
        </p>
        <div class='table-wrap'>
          <table>
            <thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
            {#each repoConfigFields as [field, type, description]}
              <tr><td><code>{field}</code></td><td class='mono type-col'>{type}</td><td>{@html description}</td></tr>
            {/each}
            </tbody>
          </table>
        </div>

        <h3>Extension Class</h3>
        <p class='text-muted'>
          Extensions extend <code>AbstractSource</code> and implement four methods:
          <code>single</code>, <code>batch</code>, <code>movie</code>, and <code>validate</code>.
        </p>
        <pre class='code-block'>{classExample}</pre>
        <p class='text-muted'>
          The <code>validate()</code> function supports failover logic, you check several URLs and reassign
          <code>this.url</code> to a working endpoint before queries begin:
        </p>
        <pre class='code-block'>{mirrorExample}</pre>

        <h3>Options Object</h3>
        <p class='text-muted'>Passed as the first parameter to <code>single</code>, <code>batch</code>, and <code>movie</code>:</p>
        <div class='table-wrap'>
          <table>
            <thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
            {#each optionFields as [field, type, description]}
              <tr><td><code>{field}</code></td><td class='mono type-col'>{type}</td><td>{@html description}</td></tr>
            {/each}
            </tbody>
          </table>
        </div>
        <p class='text-muted note'>
          Mapping fields such as <code>anidbAid</code>, <code>anidbEid</code>, <code>tvdbAid</code>,
          <code>tvdbEid</code>, <code>imdbAid</code>, and <code>mvdbAid</code> significantly improve
          search accuracy when available. It is recommended to make use of them wherever possible.
        </p>

        <h3>Results Object</h3>
        <p class='text-muted'>Each method returns a <code>Promise&lt;TorrentResult[]&gt;</code>:</p>
        <div class='table-wrap'>
          <table>
            <thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
            {#each resultFields as [field, type, description]}
              <tr><td><code>{field}</code></td><td class='mono type-col'>{type}</td><td>{@html description}</td></tr>
            {/each}
            </tbody>
          </table>
        </div>

        <h3>Extension Deprecation</h3>
        <p class='text-muted'>
          Extensions support a <code>deprecated</code> flag in the manifest to mark them as no
          longer maintained or as having had their source shut down. Deprecated extensions are
          visually indicated in the UI so users know to look for alternatives.
        </p>

        <h3>Tips for Extension Developers</h3>
        <ul class='check-list text-muted'>
          <li>Use <code>anitomyscript</code> (exposed as <code>this.anitomyscript</code> no import needed) to parse file names accurately, especially useful for ambiguous plain-text searches</li>
          <li>Always include both original and romanized/translated titles in queries; passing only a modified title can cause mismatches</li>
          <li>Use <code>anidbEid</code>, <code>tvdbEid</code>, and the mapping objects wherever possible, they significantly improve accuracy for series with ambiguous or duplicate titles</li>
          <li>The <code>validate()</code> method exists to support failover logic, you can check multiple URLs and assign <code>this.url</code> to a working one before queries begin</li>
          <li>For <code>movie()</code>, if your source can't distinguish movies from episodes, return an empty array and rely on <code>single()</code> instead</li>
          <li>Test locally with a direct file path to your <code>index.json</code> before publishing</li>
          <li>Markdown and basic HTML are supported in extension <code>description</code> fields</li>
          <li>The reference implementation at <code>{DUMMY_EXTENSION_SOURCE}</code> is fully functional and generates dummy results. Add it to explore how all parts of an extension fit together</li>
        </ul>
      </div>
    </section>
  </div>
</div>

<style>
  .page-head {
    padding: 64px 0 44px;
    border-bottom: 1px solid var(--border-soft);
  }
  .page-head h1 {
    font-size: clamp(2rem, 4vw, 2.7rem);
    margin: 14px 0 16px;
  }
  .page-head p {
    max-width: 680px;
    font-size: 16px;
    margin-bottom: 20px;
  }

  .note {
    margin: 12px 0;
    font-size: 14px;
  }

  .narrow {
    max-width: 820px;
  }

  h2 {
    font-size: clamp(1.5rem, 2.8vw, 2rem);
    margin-bottom: 16px;
  }
  h3 {
    font-size: 18px;
    margin: 36px 0 12px;
  }

  p {
    font-size: 15px;
    margin-bottom: 14px;
  }

  .steps {
    padding-left: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .steps li {
    font-size: 14px;
    padding-left: 4px;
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
  }

  .type-col {
    color: var(--text-faint);
    white-space: nowrap;
  }

  .content {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .doc-section {
    padding: 20px 0;
    scroll-margin-top: 90px;
  }

  .layout {
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 56px;
    padding: 48px 24px 96px;
  }

  @media (max-width: 900px) {
    .layout {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
</style>