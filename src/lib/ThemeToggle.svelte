<script>
  import { theme, toggleTheme } from '../stores/theme.js'
  import { Sun, Moon } from '@lucide/svelte'
</script>

<button
  class='toggle'
  onclick={toggleTheme}
  aria-label={`Switch to ${$theme === 'dark' ? 'light' : 'dark'} mode`}
  title={`Switch to ${$theme === 'dark' ? 'light' : 'dark'} mode`}>
  {#if $theme === 'dark'}
    <Sun size='18px' strokeWidth='2'/>
  {:else}
    <Moon size='18px' strokeWidth='2'/>
  {/if}
</button>

<style>
  .toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: var(--bg-elevated);
    color: var(--text-muted);
    transition: color .2s var(--ease), border-color .2s var(--ease), transform .2s var(--ease);
  }
  .toggle:hover {
    color: var(--accent);
    border-color: var(--accent);
    transform: rotate(-12deg);
  }
</style>