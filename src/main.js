import './css.css'
import App from './App.svelte'
import { mount } from 'svelte'

/** @type {ReturnType<typeof mount>} */
const app = mount(App, /** @type {import('svelte').MountOptions<Record<string, never>>} */ { target: (document.getElementById('app')) })

export default app