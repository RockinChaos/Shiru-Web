<script>
  import { ChevronDown } from '@lucide/svelte'
  import { slide } from 'svelte/transition'
  import { onMount, untrack } from 'svelte'

  /** @type {{ items?: { label: string, body: string }[], startOpen?: number, sharedWith?: { id: number | null, index: number } | null }} */
  let { items = [], startOpen = -1, sharedWith = null } = $props()

  /** @type {number} */
  const id = $derived(items.reduce((acc, item) => acc + [...item.label].reduce((s, c) => s + c.charCodeAt(0), 0), 0))

  /** @type {number} */
  let index = $state(untrack(() => startOpen))
  /** @type {number} */
  let openIndex = $derived(sharedWith ? (sharedWith.id === id ? sharedWith.index : -1) : index)

  /**
   * Toggles the item at the index open or closed.
   *
   * @param {number} i
   */
  function toggle(i) {
    const next = openIndex === i ? -1 : i
    if (sharedWith) {
      sharedWith.id = id
      sharedWith.index = next
    } else {
      index = next
    }
  }

  onMount(() => {
    if (sharedWith && sharedWith.id === null) {
      sharedWith.id = id
      sharedWith.index = startOpen
    }
  })
</script>

<div class='acc-list'>
  {#each items as item, index}
    <div class='acc-item' class:open={openIndex === index}>
      <button class='acc-label' onclick={() => toggle(index)} aria-expanded={openIndex === index}>
        <span>{item.label}</span>
        <span class='chev'><ChevronDown size='16px' strokeWidth='2'/></span>
      </button>
      {#if openIndex === index}
        <div class='acc-body text-muted' transition:slide={{ duration: 250 }}>
          {@html item.body}
        </div>
      {/if}
    </div>
  {/each}
</div>

<style>
  .chev {
    display: flex;
    flex-shrink: 0;
    color: var(--text-faint);
    transition: transform .2s var(--ease);
  }

  .acc-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .acc-item {
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    background: var(--surface);
    overflow: hidden;
  }
  .acc-item.open {
    border-color: var(--accent);
  }
  .acc-item.open .chev {
    transform: rotate(180deg);
    color: var(--accent);
  }
  .acc-label {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 18px 22px;
    background: none;
    border: none;
    color: var(--text);
    font-size: 15px;
    font-weight: 500;
    text-align: left;
  }
  .acc-body {
    padding: 0 22px 20px;
    font-size: 14px;
    line-height: 1.7;
  }
  .acc-body :global(code) {
    background: var(--bg-elevated);
    border: 1px solid var(--border-soft);
    padding: 2px 6px;
    border-radius: 5px;
    font-size: 13px;
    color: var(--accent);
    font-family: var(--font-mono);
  }
</style>