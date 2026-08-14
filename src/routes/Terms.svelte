<script>
  import { reveal, APP_LICENSE_URL } from '../lib/util.js'
  import { ArrowRight } from '@lucide/svelte'

  /** @type {string} */
  const lastUpdated = new Date('2026-08-13T17:00:00Z') // utc timestamp
    .toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
</script>

<svelte:head>
  <title>Terms of Use | Shiru</title>
</svelte:head>

<header class='page-head'>
  <div class='container narrow'>
    <span class='eyebrow'>Legal</span>
    <h1>Terms of Use</h1>
    <p class='updated text-faint'>Last updated: {lastUpdated}</p>
    <p class='text-muted'>
      Permission is hereby granted, free of charge, to any person obtaining a copy of the
      software, hereinafter referred to as "the software," to use the software, but not to
      sell or redistribute the software under the same name, subject to the conditions
      below.
    </p>
  </div>
</header>

<section class='section'>
  <div class='container narrow' use:reveal>
    <h2>Software "as is"</h2>
    <p class='text-muted'>
      The software is provided "as is", without warranty of any kind, express or implied,
      including but not limited to the warranties of merchantability, fitness for a particular
      purpose, and non-infringement. The authors and copyright holders make no representations or
      warranties regarding the functionality, fitness for a particular purpose, or
      non-infringement of the software.
    </p>

    <h2>Limitation of liability</h2>
    <p class='text-muted'>
      In no event shall the authors or copyright holders be liable for any claim, damages, or
      other liability, whether in an action of contract, tort, or otherwise, arising from, out of,
      or in connection with the software or the use or other dealings in the software.
    </p>

    <h2>Content ownership and responsibility</h2>
    <p class='text-muted'>
      Shiru does not host, distribute, or provide any media content. It is a bring-your-own-content
      application designed for managing and playing media that you legally own. Users are
      responsible for obtaining their own content and for complying with all applicable laws and
      the terms of service of any third-party services they use.
    </p>

    <h2>Extensions</h2>
    <p class='text-muted'>
      Shiru supports optional third-party extensions that allow it to connect to content sources
      you configure yourself. These extensions are not developed, reviewed, or maintained by the
      authors of Shiru, and their behavior, reliability, and legality are entirely outside of the
      authors' control. Use of any extension, and any content accessed through it, is done
      entirely at the user's own risk and discretion.
    </p>

    <h2>Use at your own risk</h2>
    <p class='text-muted'>
      The user acknowledges that the software is a torrent client designed to facilitate the
      downloading and uploading of torrent files. The authors and copyright holders are not
      responsible for any consequences or events arising directly or indirectly from the use of
      the software, including but not limited to data loss, system damage, legal ramifications, or
      any other unforeseen incidents.
    </p>

    <h2>Availability & discontinuation</h2>
    <p class='text-muted'>
      Shiru is provided completely free of charge, and there is no obligation to continue
      developing, maintaining, updating, or supporting it. The authors reserve the right to
      discontinue the project, or any part of it, at any time and without notice.
    </p>

    <h2>Governing law</h2>
    <p class='text-muted'>
      These Terms shall be governed by and construed in accordance with the laws of the
      jurisdiction in which the copyright holder resides, without regard to its conflict of law
      provisions. Any disputes arising from these Terms or the use of the software shall be
      subject to the exclusive jurisdiction of the courts in that jurisdiction.
    </p>

    <h2>No redistribution under the same name</h2>
    <p class='text-muted'>
      The user is not allowed to redistribute the software under the same name. Any redistribution
      of the software must be done under a different name or identifier.
    </p>

    <h2>No resale under the Shiru name</h2>
    <p class='text-muted'>
      The user is not allowed to sell the software, in whole or in part, under the "Shiru" name or
      branding, to any third party.
    </p>

    <h2>Relationship to the source code license</h2>
    <p class='text-muted'>
      Shiru's source code is licensed separately under the
      <a class='meta' href={APP_LICENSE_URL} target='_blank' rel='noreferrer'>GNU General Public License v3.0 (GPLv3)</a>.
      Nothing in these Terms restricts any rights already granted to you under that license with
      respect to the source code itself, including the rights to view, modify, and redistribute
      it in accordance with the GPLv3. The restrictions above apply specifically to the "Shiru"
      name, logo, and associated branding, which are not covered by the GPLv3 and are not licensed
      for use on forks, modified builds, or redistributed versions of the software without
      permission.
    </p>

    <h2>Updates to these Terms</h2>
    <p class='text-muted'>
      These terms of use may be updated at any time without notice. It is the user's
      responsibility to review these terms for any modifications. Continued use of the software
      after any such changes shall constitute your consent to such changes.
    </p>

    <a class='btn btn-ghost btn-sm back-link' href='#/privacy'>Read the Privacy Policy <ArrowRight size='14px' strokeWidth='3'/></a>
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