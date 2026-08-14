<script>
  import Accordion from '../lib/Accordion.svelte'
  import Sidebar from '../lib/Sidebar.svelte'
  import { reveal, SUPPORT_URL } from '../lib/util.js'

  /** @type {{ id: string, label: string, seek?: number, items: { label: string, body: string }[] }[]} */
  const sections = [
    {
      id: 'general',
      label: 'General',
      seek: 44,
      items: [
        {
          label: 'What extensions are there? How do I make one?',
          body: `Shiru itself provides zero built-in sources, everything comes from extensions you add. Head over to the <a class="meta" href="#/extensions">Extensions</a> page for how to add, manage, and build them.`,
        },
        {
          label: 'I have an existing media library, can Shiru import it?',
          body: `No, Shiru doesn't scan libraries the way Plex or Jellyfin do. You can, however, point Shiru's Torrent Download Location setting at a folder you already use; picking torrents already in that folder skips re-downloading them (make sure <code>Persist Files</code> is on, or Shiru will clean up watched content). You can also "upload" local files directly through the Torrent Manager's upload button.`,
        },
        {
          label: 'Does Shiru stream the video, or does it store it?',
          body: `Neither exactly. Shiru stores one torrent on disk at a time (unless <code>Persist Files</code> is enabled), and it doesn't purely stream, since it also needs to seed the data it downloads to keep the swarm alive. Note it stores one <em>torrent</em>, not one <em>video</em>, a single torrent can bundle many video files and take up real space.`,
        },
        {
          label: 'What are these "shiru://" links I keep getting sent?',
          body: `They're meant to be pasted directly into the app, they can view a series, join a Watch Together party, play a specific torrent, and more. You get a <code>shiru://</code> link instead of a normal hyperlink because Shiru is designed to be standalone and doesn't rely on a website to redirect you.`,
        },
        {
          label: 'Is this safe?',
          body: 'Shiru\'s playback is built entirely on the BitTorrent protocol. It\'s worth understanding how peer-to-peer technology works before diving in.',
        },
        {
          label: 'Why is it a native app, not a website?',
          body: 'The BitTorrent protocol needs raw TCP/UDP access, and browsers can\'t reach the global peer-to-peer network without it, that\'s the whole reason. A WebRTC-based BitTorrent implementation does exist, but no major client has adopted it yet, and the underlying libtorrent library is still maturing its WebRTC support, so there\'s no real global network on that side yet. That may well change down the line.',
        },
        {
          label: 'Shiru crashed too many times.',
          body: `This usually happens after jumping from a very old version straight to the very latest. Uninstall Shiru, delete your app data, then reinstall. On Windows delete <code>%AppData%/shiru</code>, on macOS delete <code>~/Library/Application Support/shiru</code>, on Linux delete <code>~/.config/shiru</code>, and on Android clear the app's storage from your device settings. If it keeps happening, open an issue on <a class='meta' href='${SUPPORT_URL}' target='_blank' rel='noreferrer'>GitHub</a> for help.`,
        }
      ]
    },
    {
      id: 'playback',
      label: 'Playback',
      seek: 65,
      items: [
        {
          label: 'Can I close the miniplayer?',
          body: `Yes. The <code>-</code> button minimizes the player and turns the "Now Playing" button into a shortcut back to the player page, right-click it (or press-and-hold on mobile) to open the series details instead. There's also a dedicated details (eye) button on the player page itself. Alternatively, the <code>x</code> button fully unloads the current torrent, which hides the miniplayer until the next torrent loads.`,
        },
        {
          label: 'Why isn\'t my content playing?',
          body: 'Usually one of four things: no sources are currently available for that title, your download speed isn\'t fast enough, your ISP is blocking peer-to-peer connections (a VPN or network configuration change can fix this), or Shiru simply couldn\'t find a matching torrent for that title.',
        },
        {
          label: 'I selected an episode to play, but Shiru plays something else!',
          body: `Matching the exact episode you want isn't always trivial. If the wrong file loaded, you can correct it on the fly from the player itself. Open the <code>More</code> menu on the seekbar and select <code>File Manager</code> to change the resolved media. You can also disable autoplay torrents in settings to pick the torrent yourself during episode selection, or paste a specific <code>.torrent</code> file URL or magnet link directly into Shiru to play it manually. If you can reliably reproduce a mismatch, please open an issue on <a class='meta' href='${SUPPORT_URL}' target='_blank' rel='noreferrer'>GitHub</a> with the details so the matching accuracy can be improved.`,
        }
      ]
    },
    {
      id: 'p2p',
      label: 'Peer-to-Peer',
      items: [
        {
          label: 'Can I reduce the upload speed?',
          body: 'No. Shiru seeds the torrents to keep the swarm healthy, so the upload speed matching the download is intentional and not configurable.',
        },
        {
          label: 'Can I play my own torrents?',
          body: 'Yes. You can set a different RSS feed for the home page to check for new releases, and you can paste or drag-and-drop a torrent file or magnet link anywhere in the app, Shiru will do its best to auto-detect which series it belongs to.',
        },
        {
          label: 'How is this different from sequential downloading in qBittorrent?',
          body: 'Unlike a simple sequential mode, Shiru prioritizes the exact pieces needed for playback based on where you are (and where you seek to), rather than always fetching strictly in order.',
        },
        {
          label: 'Won\'t this kill swarm health?',
          body: 'On average, no. Shiru always seeds the torrent currently loaded for playback, and its upload speed is forced to match the download speed. On top of that, Shiru continues seeding your recently watched torrents in the background, set to 5 on desktop and 2 on mobile by default. Together, that already puts Shiru well ahead of the average leecher who drops a torrent the moment it finishes downloading.',
        }
      ]
    }
  ]

  /** @type {{ id: number | null, index: number }} */
  let sharedWith = $state({ id: null, index: -1 })
</script>

<svelte:head>
  <title>FAQ | Shiru</title>
</svelte:head>

<header class='page-head'>
  <div class='container'>
    <span class='eyebrow'>We Have Answers</span>
    <h1>Frequently Asked Questions</h1>
    <p class='text-muted'>
      The most common questions about Shiru and its usage.
    </p>
    <p class='text-muted'>
      Can't find what you are look for? Feel free to reach out on <a class='meta' href={SUPPORT_URL} target='_blank' rel='noreferrer'>GitHub</a> for support!
    </p>
  </div>
</header>

<div class='container layout'>
  <Sidebar {sections} />
  <div class='content'>
    {#each sections as section, index}
      <section id={section.id} class='doc-section' use:reveal>
        <h2>{section.label}</h2>
        <Accordion items={section.items} {sharedWith} />
      </section>
      {#if index < (sections.length - 1)}
        <div class='seekbar-divider section-divider' style='--seek: {section.seek}%'></div>
      {/if}
    {/each}
  </div>
</div>

<style>
  .doc-section {
    padding: 20px 0;
    scroll-margin-top: 90px;
  }
  .doc-section h2 {
    font-size: clamp(1.4rem, 2.4vw, 1.8rem);
    margin: 10px 0 18px;
  }
</style>