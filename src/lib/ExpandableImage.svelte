<script>
  import { openLightbox } from './lightbox.svelte.js'
  import { reveal } from './util.js'
  import { ZoomIn } from '@lucide/svelte'

  /** @type {{ src: string, alt: string, imgClass?: string, wrapClass?: string, revealOptions?: Object|null }} */
  let { src, alt, imgClass = 'showcase-img', wrapClass = '', revealOptions = null } = $props()

  /**
   * @param {HTMLElement} node
   * @returns {Object}
   */
  function imgReveal(node) {
    if (!revealOptions) return {}
    return reveal(node, revealOptions)
  }
</script>

<button class='showcase-img-btn {wrapClass}' use:imgReveal onclick={() => openLightbox({ title: alt, img: src })} aria-label={`View larger screenshot for ${alt}`}>
  <img class={imgClass} {src} {alt} />
  <span class='zoom-hint'>
    <ZoomIn size={14} />
    Click to enlarge
  </span>
</button>

<style>
  .showcase-img-btn {
    display: block;
    position: relative;
    width: 100%;
    padding: 0;
    border: none;
    background: none;
    cursor: zoom-in;
    border-radius: 4px;
  }

  :global(.showcase-img) {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 4px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
    transition: border-color .2s var(--ease);
  }

  .showcase-img-btn:hover :global(.showcase-img) {
    border-color: var(--accent);
  }

  .zoom-hint {
    position: absolute;
    bottom: 14px;
    right: 14px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--bg-elevated) 88%, transparent);
    backdrop-filter: blur(6px);
    border: 1px solid var(--border);
    color: var(--text-muted);
    font-size: 12px;
    opacity: 0;
    transform: translateY(4px);
    transition: opacity .2s var(--ease), transform .2s var(--ease);
  }

  .showcase-img-btn:hover .zoom-hint,
  .showcase-img-btn:focus-visible .zoom-hint {
    opacity: 1;
    transform: translateY(0);
  }
</style>