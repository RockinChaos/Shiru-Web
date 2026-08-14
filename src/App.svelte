<script>
  // noinspection ES6UnusedImports
  import Router from 'svelte-spa-router'
  import Lightbox from './lib/Lightbox.svelte'
  import Navbar from './lib/Navbar.svelte'
  import Footer from './lib/Footer.svelte'
  import Home from './routes/Home.svelte'
  import Features from './routes/Features.svelte'
  import Extensions from './routes/Extensions.svelte'
  import Faq from './routes/Faq.svelte'
  import Terms from './routes/Terms.svelte'
  import Privacy from './routes/Privacy.svelte'
  import Download from './routes/Download.svelte'
  import NotFound from './routes/NotFound.svelte'

  /** @type {Record<string, any>} */
  const routes = {
    '/': Home,
    '/features': Features,
    '/extensions': Extensions,
    '/faq': Faq,
    '/terms': Terms,
    '/privacy': Privacy,
    '/download': Download,
    '*': NotFound
  }
</script>

<Navbar />
<main>
  <Router {routes} restoreScrollState={true} />
</main>
<Lightbox />
<Footer />