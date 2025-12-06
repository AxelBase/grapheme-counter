<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Grapheme Clusters vs Code Points vs Bytes | Grapheme Counter Blog</title>
  <meta name="description" content="When to use grapheme clusters, code points, UTF-16 units, or UTF-8 bytes — a practical guide for developers and product designers." />
  <meta property="og:title" content="Grapheme Clusters vs Code Points vs Bytes" />
  <meta property="og:description" content="The complete guide to choosing the right text measurement for user experience, storage, validation, and performance." />
  <meta property="og:url" content="{base}/blog/posts/post5" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Grapheme Clusters vs Code Points vs Bytes</p>
  </div>

  <article class="prose">
    <h1>Grapheme Clusters vs Code Points vs Bytes</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>Modern text has four different ways to measure length, and each serves a different purpose. Understanding when to use grapheme clusters, code points, UTF-16 units, or UTF-8 bytes prevents bugs, improves user experience, and helps make better technical decisions.</p>

    <p>Grapheme clusters are the only measurement that matches human perception. When a user asks “how many characters did I type?”, this is the number they expect. Use it for input limits that feel fair and intuitive, cursor movement, text selection, and any place where human visible characters matter.</p>

    <h2>Code Points: The Technical Truth</h2>
    <p>Code points are the atomic units of Unicode. Every character — including combining marks and modifiers — has its own code point. This count is useful when working with Unicode algorithms, normalization, or when you need to know exactly how many individual pieces make up a string.</p>

    <h3>UTF-16 Units: JavaScript Reality</h3>
    <p>JavaScript strings are sequences of UTF-16 code units. Characters above U+FFFF require two units (a surrogate pair). This is what string.length returns and what most JavaScript text-processing functions operate on. You rarely want this for user-facing limits, but it’s essential to know when optimizing memory or interfacing with older APIs.</p>

    <h3>UTF-8 Bytes: Storage and Network</h3>
    <p>When text is saved to disk or sent over the network, it’s almost always encoded as UTF-8. Each code point uses between one and four bytes. This measurement matters for database sizing, API payloads, and file storage limits.</p>

    <h2>Practical Decision Guide</h2>
    <p>Use grapheme clusters for anything users see or interact with. Use code points for Unicode processing. Use UTF-16 units only when working within JavaScript internals. Use UTF-8 bytes for storage and transmission calculations. Mixing these up is the root cause of most character-counting bugs today.</p>

    <p>Modern applications increasingly need all four measurements available. The best tools show them side by side so developers and users understand exactly what’s happening under the hood.</p>

    <p class="italic-note">The right count depends on the question you’re asking — know which one to use.</p>
  </article>
</div>

<style>
  .post-layout { max-width:800px; padding:2rem 1rem 4rem; margin:0 auto; }
  .breadcrumbs { display:flex; align-items:center; gap:0.5rem; margin-bottom:1.5rem; font-size:0.9rem; color:var(--text-secondary); }
  .breadcrumbs a { color:var(--accent-secondary); text-decoration:none; }
  .breadcrumbs a:hover { text-decoration:underline; }
  .breadcrumbs p { margin:0; color:var(--text-primary); font-weight:500; }
  .prose { line-height:1.8; }
  .prose .post-meta { color:var(--text-secondary); font-size:0.9rem; margin-bottom:2rem; border-bottom:1px solid var(--border-color); padding-bottom:1rem; }
  .prose h1 { font-size:2.5rem; margin-bottom:0.5rem; color:var(--accent-secondary); }
  .prose h2 { margin-top:2.5rem; border-bottom:1px solid var(--secondary-bg); padding-bottom:0.5rem; color:var(--accent-secondary); }
  .prose h3 { margin-top:2rem; color:var(--accent-primary); }
  .prose p { color:var(--text-primary); margin-bottom:1.25rem; }
  .prose .italic-note { font-style:italic; color:var(--text-secondary); text-align:center; margin-top:3rem; font-size:1.1rem; }
</style>