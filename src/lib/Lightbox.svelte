<script>
  import { lightboxState, closeLightbox } from './lightbox.svelte.js'
  import { fade, scale as scaleTransition } from 'svelte/transition'
  import { X, ZoomIn, ZoomOut } from '@lucide/svelte'

  /** @type {number[]} */
  const ZOOM_LEVELS = [1, 1.5, 2, 2.5, 3, 3.5, 4]
  /** @type {number} */
  const MIN_SCALE = 1
  /** @type {number} */
  const MAX_SCALE = 4
  /** @type {Map<number, {x: number, y: number}>} */
  const pointers = /** @type {Map<number, {x: number, y: number}>} */ (new Map())

  /** @type {number} */
  let scale = $state(1)
  /** @type {number} */
  let tx = $state(0)
  /** @type {number} */
  let ty = $state(0)
  /** @type {HTMLImageElement} */
  let imgEl = $state()
  /** @type {{x: number, y: number, tx: number, ty: number} | null} */
  let panStart = null
  /** @type {{dist: number, scale: number} | null} */
  let pinchStart = null

  /**
   * Clamps the pan offset so the scaled image can't be dragged past its own edges.
   *
   * @param {number} scale Current zoom scale
   */
  function clampPan(scale) {
    if (!imgEl) return
    const maxX = (imgEl.offsetWidth * (scale - 1)) / 2
    const maxY = (imgEl.offsetHeight * (scale - 1)) / 2
    tx = Math.min(maxX, Math.max(-maxX, tx))
    ty = Math.min(maxY, Math.max(-maxY, ty))
  }

  /**
   * Zooms to targetScale while keeping the point at (clientX, clientY) visually fixed.
   *
   * @param {number} clientX
   * @param {number} clientY
   * @param {number} targetScale Desired scale, clamped to [MIN_SCALE, MAX_SCALE]
   */
  function zoomAt(clientX, clientY, targetScale) {
    const rect = imgEl.getBoundingClientRect()
    const cx = clientX - (rect.left + rect.width / 2)
    const cy = clientY - (rect.top + rect.height / 2)
    const newScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, targetScale))
    tx += cx * (1 - newScale / scale)
    ty += cy * (1 - newScale / scale)
    scale = newScale
    if (scale === MIN_SCALE) {
      tx = 0
      ty = 0
    } else clampPan(scale)
  }

  /**
   * Steps the zoom to the next/previous zoom level stop.
   *
   * @param {number} direction +1 to zoom in a step, -1 to zoom out a step
   */
  function stepZoom(direction) {
    let index = 0
    let closestDiff = Infinity
    for (let i = 0; i < ZOOM_LEVELS.length; i++) {
      const diff = Math.abs(ZOOM_LEVELS[i] - scale)
      if (diff < closestDiff) {
        closestDiff = diff
        index = i
      }
    }
    index = Math.min(ZOOM_LEVELS.length - 1, Math.max(0, index + direction))
    zoomAt(innerWidth / 2, innerHeight / 2, ZOOM_LEVELS[index])
  }

  /**
   * Zooms in/out around the cursor on scroll, normalizing deltaY across devices.
   *
   * @param {WheelEvent} event
   */
  function onWheel(event) {
    event.preventDefault()
    const pixelDelta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * window.innerHeight : event.deltaY
    const delta = Math.max(-100, Math.min(100, pixelDelta))
    zoomAt(event.clientX, event.clientY, scale * Math.exp(-delta * .002))
  }

  /**
   * Begins a single-finger pan or, if a second finger joins, a two-finger pinch.
   *
   * @param {PointerEvent} event
   */
  function onPointerDown(event) {
    imgEl.setPointerCapture(event.pointerId)
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (pointers.size === 1 && scale > 1) {
      panStart = { x: event.clientX, y: event.clientY, tx, ty }
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]
      pinchStart = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale }
      panStart = null
    }
  }

  /**
   * Applies pinch-zoom or single-finger pan based on how many pointers are active.
   *
   * @param {PointerEvent} event
   */
  function onPointerMove(event) {
    if (!pointers.has(event.pointerId)) return
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointers.size === 2 && pinchStart) {
      const [a, b] = [...pointers.values()]
      const dist = Math.hypot(a.x - b.x, a.y - b.y)
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      zoomAt(mid.x, mid.y, pinchStart.scale * (dist / pinchStart.dist))
    } else if (panStart && scale > 1) {
      tx = panStart.tx + (event.clientX - panStart.x)
      ty = panStart.ty + (event.clientY - panStart.y)
      clampPan(scale)
    }
  }

  /**
   * Releases a pointer, ending pinch/pan or restarting pan with the remaining finger.
   *
   * @param {PointerEvent} event
   */
  function onPointerUp(event) {
    pointers.delete(event.pointerId)
    if (pointers.size < 2) pinchStart = null
    if (pointers.size === 1 && scale > 1) {
      const [point] = [...pointers.values()]
      panStart = { x: point.x, y: point.y, tx, ty }
    } else if (pointers.size === 0) {
      panStart = null
    }
  }

  /** @param {KeyboardEvent} event */
  function onKey(event) {
    if (event.key === 'Escape') closeLightbox()
  }

  /** Resets zoom and locks Escape/page-scroll for as long as the lightbox is open. */
  function setupLightbox() {
    scale = 1
    tx = 0
    ty = 0

    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return {
      destroy() {
        window.removeEventListener('keydown', onKey)
        document.body.style.overflow = prevOverflow
      }
    }
  }
</script>

{#if lightboxState.src}
  <div
      class='lightbox-backdrop'
      use:setupLightbox
      transition:fade={{ duration: 150 }}
      onclick={closeLightbox}
      role='button'
      tabindex='0'
      onkeydown={(e) => e.key === 'Escape' && closeLightbox()}
      aria-label='Close lightbox'
  >
    <button class='lightbox-close' onclick={closeLightbox} aria-label='Close'>
      <X size='22' />
    </button>

    <div class='lightbox-img-wrap' role='presentation' onclick={(e) => e.stopPropagation()} transition:scaleTransition={{ duration: 200, start: .94 }}>
      <img
          bind:this={imgEl}
          class='lightbox-img'
          class:zoomed={scale > 1}
          src={lightboxState.src}
          alt={lightboxState.alt}
          draggable='false'
          style={`transform: translate(${tx}px, ${ty}px) scale(${scale})`}
          ondblclick={(event) => zoomAt(event.clientX, event.clientY, scale > 1 ? 1 : 2.5)}
          onwheel={onWheel}
          onpointerdown={onPointerDown}
          onpointermove={onPointerMove}
          onpointerup={onPointerUp}
          onpointercancel={onPointerUp}
      />
    </div>

    <div class='lightbox-controls' role='presentation' onclick={(e) => e.stopPropagation()}>
      <button onclick={() => stepZoom(-1)} disabled={scale <= MIN_SCALE} aria-label='Zoom out'>
        <ZoomOut size='18' />
      </button>
      <span class='lightbox-zoom-level'>{Math.round(scale * 100)}%</span>
      <button onclick={() => stepZoom(1)} disabled={scale >= MAX_SCALE} aria-label='Zoom in'>
        <ZoomIn size='18' />
      </button>
    </div>
  </div>
{/if}

<style>
  .lightbox-backdrop {
    position: fixed;
    inset: 0;
    background: color-mix(in srgb, var(--bg-elevated) 15%, transparent);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 200;
    padding: 12px;
  }

  .lightbox-img-wrap {
    padding: 0;
    border: none;
    background: none;
    display: block;
    overflow: hidden;
  }
  .lightbox-img {
    display: block;
    max-height: 88vh;
    width: auto;
    height: auto;
    border-radius: 4px;
    box-shadow: var(--shadow);
    touch-action: none;
    user-select: none;
    transform-origin: center;
    cursor: zoom-in;
  }
  .lightbox-img.zoomed {
    cursor: grab;
    border-radius: 0;
  }
  .lightbox-img.zoomed:active {
    cursor: grabbing;
  }

  .lightbox-close {
    position: fixed;
    top: 24px;
    right: 28px;
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--bg-elevated);
    border: 1px solid var(--border);
    color: var(--text);
  }
  .lightbox-close:hover {
    color: var(--accent);
    border-color: var(--accent);
  }

  .lightbox-controls {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 10px;
    border-radius: 999px;
    background: var(--bg-elevated);
    border: 1px solid var(--border);
    cursor: default;
  }
  .lightbox-controls button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: none;
    border: none;
    color: var(--text);
  }
  .lightbox-controls button:hover:not(:disabled) {
    color: var(--accent);
  }
  .lightbox-controls button:disabled {
    opacity: .35;
    cursor: not-allowed;
  }

  .lightbox-zoom-level {
    font-size: 12px;
    color: var(--text);
    min-width: 40px;
    text-align: center;
  }

  :global(html) {
    scrollbar-gutter: stable;
  }

  @media (max-width: 560px) {
    .lightbox-backdrop {
      padding: 4px;
    }
  }
</style>