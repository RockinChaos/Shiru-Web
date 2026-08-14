<script>
  import { ArrowRight } from '@lucide/svelte'
  import { reveal } from '../lib/util.js'

  /** @type {string} */
  const lastUpdated = new Date('2026-08-13T17:00:00Z') // utc timestamp
    .toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
</script>

<svelte:head>
  <title>Privacy Policy | Shiru</title>
</svelte:head>

<header class='page-head'>
  <div class='container narrow'>
    <span class='eyebrow'>Legal</span>
    <h1>Privacy Policy</h1>
    <p class='updated text-faint'>Last updated: {lastUpdated}</p>
    <p class='text-muted'>
      This document outlines the data practices associated with the use of the Shiru application,
      referred to below as "the application."
    </p>
  </div>
</header>

<section class='section'>
  <div class='container narrow' use:reveal>
    <h2>Local storage of basic metadata</h2>
    <p class='text-muted'>
      The application stores basic metadata locally, along with data essential for the BitTorrent
      protocol to function. This includes:
    </p>
    <ul class='check-list text-muted'>
      <li>Torrent file information (e.g. file names, sizes, structure)</li>
      <li>Magnet links or torrent URLs</li>
      <li>Information related to the download/upload status of torrent files</li>
      <li>User settings and preferences</li>
    </ul>

    <h2>Third-party service - AniList</h2>
    <p class='text-muted'>
      The application interfaces with
      <a class='meta' href='https://anilist.co/terms' target='_blank' rel='noreferrer'>AniList</a>,
      a third-party service. Please refer to AniList's own privacy policy to understand the
      protocols governing data management by that service.
    </p>

    <h2>Third-party service - MyAnimeList</h2>
    <p class='text-muted'>
      The application interfaces with
      <a class='meta' href='https://myanimelist.net/about/terms_of_use' target='_blank' rel='noreferrer'>MyAnimeList</a>,
      a third-party service. Please refer to MyAnimeList's own privacy policy to understand the
      protocols governing data management by that service.
    </p>

    <h2>Third-party service - Discord</h2>
    <p class='text-muted'>
      When enabled, the application shares your current activity such as the title,
      episode, and live playback progress of what you're watching with Discord via its
      official Rich Presence integration. This information becomes visible to your Discord
      friends and any servers you're active in while the feature is on. Discord Rich Presence is
      fully toggleable per profile and can be disabled at any time in settings. This data is
      exchanged directly between the application and the Discord client; the application does not
      separately collect or store it. Refer to Discord's own
      <a class='meta' href='https://discord.com/privacy' target='_blank' rel='noreferrer'>privacy policy</a>
      to understand how Discord handles this information.
    </p>

    <h2>Extensions</h2>
    <p class='text-muted'>
      The application supports optional third-party extensions, which let it fetch content from
      sources you configure yourself, such as a personal media server. Extensions run outside of
      the application's own infrastructure, and any queries or data including anime
      titles, identifiers, and search terms sent to an extension's source is handled
      entirely by that third party, according to its own practices. The application does not
      review, endorse, or control any extension source, and is not responsible for how a given
      extension or its host handles data. Users should use their own judgment when adding
      extension sources.
    </p>

    <h2>Update checks</h2>
    <p class='text-muted'>
      The application periodically checks GitHub's public release feed to determine whether a
      newer version is available. This check only requests public version information and does
      not transmit any personal or user-identifying data.
    </p>

    <h2>Non-usage and non-sharing of user data</h2>
    <p class='text-muted'>
      The application does not utilize or share user data. Personal information is not tracked,
      stored, or processed in any manner.
    </p>

    <h2>Absence of user action tracking</h2>
    <p class='text-muted'>
      The application does not employ mechanisms for tracking or analyzing user actions. User
      activity within the application is not monitored.
    </p>

    <h2>Children's privacy</h2>
    <p class='text-muted'>
      This application is not directed to children under the age of 13. Users represent that they
      are considered an adult under the laws applicable to them, or that they are using the
      application only with the assistance of a parent or guardian. Under no circumstances may
      persons under the age of 13 use this application.
    </p>

    <h2>Crash reports & debug logs</h2>
    <p class='text-muted'>
      The application does not automatically collect or transmit crash reports or debug logs.
      Should a user choose to report an issue, they may manually export and share a debug log file
      directly with the developer; this is entirely optional and only ever happens at the user's
      own initiative.
    </p>

    <h2>Exclusively necessary data for the BitTorrent protocol</h2>
    <p class='text-muted'>
      The application exposes only the data required for the BitTorrent protocol to function.
      This includes:
    </p>
    <ul class='check-list text-muted'>
      <li>IP addresses of connected peers</li>
      <li>Piece information for data integrity verification</li>
      <li>Torrent-related metadata for establishing connections</li>
    </ul>

    <h2>Data exposed to other parties</h2>
    <p class='text-muted'>
      Certain data exposed by the application, as outlined above, can potentially be observed by
      other parties participating in the BitTorrent network. This exposure is inherent to the
      functionality of the BitTorrent protocol and is beyond the application's control.
    </p>

    <h2>Security measures</h2>
    <p class='text-muted'>
      The application implements robust security measures to protect the confidentiality and
      integrity of locally stored metadata. Unauthorized access is diligently prevented.
    </p>

    <h2>Scope of this Policy</h2>
    <p class='text-muted'>
      This Privacy Policy covers the Shiru application only. It does not extend to this website,
      which is hosted on GitHub Pages; please refer to GitHub's own
      <a class='meta' href='https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement' target='_blank' rel='noreferrer'>privacy</a>
      statement for information on how GitHub handles visitor data for sites hosted on its platform.
    </p>

    <h2>Updates to this Privacy Policy</h2>
    <p class='text-muted'>
      This Privacy Policy may be updated periodically to reflect changes in operational practices.
      Users are encouraged to review the policy for any modifications. Continued use of the
      application implies acceptance of the updated policy.
    </p>

    <a class='btn btn-ghost btn-sm back-link' href='#/terms'>Read the Terms of Use <ArrowRight size='14px' strokeWidth='3'/></a>
  </div>
</section>

<style>
  .page-head {
    padding: 64px 0 40px;
    border-bottom: 1px solid var(--border-soft);
  }
  .page-head h1 {
    font-size: clamp(2rem, 4vw, 2.7rem);
    margin: 14px 0 6px;
  }
  .page-head p:not(.updated) {
    font-size: 16px;
    max-width: 640px;
  }
  .updated {
    font-family: var(--font-mono);
    font-size: 13px;
    margin-bottom: 18px;
  }

  .narrow {
    max-width: 760px;
  }

  h2 {
    font-size: 19px;
    margin: 36px 0 12px;
  }
  h2:first-child {
    margin-top: 0;
  }

  p {
    font-size: 15px;
    line-height: 1.75;
    margin-bottom: 12px;
  }
</style>