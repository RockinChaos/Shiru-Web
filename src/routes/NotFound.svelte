<script>
  import { fade } from 'svelte/transition'

  /** @type {string[]} */
  const CODE = [atob('QXJyb3dVcA=='), atob('QXJyb3dVcA=='), atob('QXJyb3dEb3du'), atob('QXJyb3dEb3du'), atob('QXJyb3dMZWZ0'), atob('QXJyb3dSaWdodA=='), atob('QXJyb3dMZWZ0'), atob('QXJyb3dSaWdodA=='), atob('Yg=='), atob('YQ==')]

  /** @type {string[]} */
  let sequence = $state([])
  /** @type {boolean} */
  let activated = $state(false)
  /** @type {number} */
  let progress = $derived(38 + Math.round((sequence.length / CODE.length) * 50))

  /**
   * Tracks keypresses and activates the Easter egg when the code is entered.
   *
   * @param {KeyboardEvent} event
   */
  function onKeydown(event) {
    if (activated) return
    const next = [...sequence, event.key]
    if (event.key !== CODE[sequence.length]) {
      sequence = event.key === CODE[0] ? [event.key] : []
      return
    }
    sequence = next
    if (sequence.length === CODE.length) activated = true
  }
</script>

<svelte:head>
  <title>Not Found | Shiru</title>
</svelte:head>

<svelte:window onkeydown={onKeydown} />

<section class='not-found'>
  <div class='container'>
    <h1>404</h1>
    <div class='swap-container'>
      {#if activated}
        <div class='swap-inner' out:fade={{ duration: 300 }} in:fade={{ duration: 300, delay: 300 }}>
          <h2>World Line Does Not Exist</h2>
          <p class='text-muted'>"Until you die there is hope, until there is hope there is a possibility, until there is a possibility, you must live."</p>
          <div class='seekbar-divider section-divider' style='--seek: {progress}%'></div>
          <a class='btn action-btn btn-primary' href='shiru://anime/97995' onclick={() => { activated = false; sequence = [] }}>Use the Reflector Device</a>
        </div>
      {:else}
        <div class='swap-inner' out:fade={{ duration: 300 }} in:fade={{ duration: 300, delay: 300 }}>
          <h2>Episode Does Not Exist</h2>
          <p class='text-muted'>The page you are looking for was skipped, filler, or never aired.</p>
          <div class='seekbar-divider section-divider' style='--seek: {progress}%'></div>
          <a class='btn action-btn btn-primary' href='#/'>Return Home</a>
        </div>
      {/if}
    </div>
  </div>
</section>

<style>
  .not-found {
    padding: 140px 0;
    text-align: center;
  }
  .not-found h1 {
    font-size: 2.4rem;
  }
  .not-found h2 {
    font-size: 1.8rem;
    margin: 2px 0 12px;
  }
  .not-found p {
    margin-bottom: 28px;
  }

  .swap-container {
    position: relative;
    min-height: 200px;
  }
  .swap-inner {
    position: absolute;
    left: 0;
    right: 0;
  }

  .action-btn {
    margin-top: 28px;
  }
</style>