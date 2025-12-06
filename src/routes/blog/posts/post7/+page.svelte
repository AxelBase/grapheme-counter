<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Common Myths in Character Counting | Grapheme Counter Blog</title>
  <meta name="description" content="Debunking the most persistent myths about emoji length, flag emojis, and how many characters text really contains." />
  <meta property="og:title" content="Common Myths in Character Counting" />
  <meta property="og:description" content="The truth behind the most widespread misconceptions about Unicode text length in 2025." />
  <meta property="og:url" content="{base}/blog/posts/post7" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Common Myths in Character Counting</p>
  </div>

  <article class="prose">
    <h1>Common Myths in Character Counting</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>Even in 2025, many myths about character counting persist across blogs, documentation, and developer forums. These misconceptions lead to real bugs in production software. Here are the most common ones — and why they’re wrong.</p>

    <p>Myth number one: “All emojis are 2 code points.” Reality: simple face emojis are two code points, but people emojis with skin tones add modifiers, and ZWJ sequences like families add many more. There is no single fixed size for “an emoji”.</p>

    <h2>The Persistent Flag Myth</h2>
    <p>Myth: “Every flag emoji is 4 code points.” Reality: every flag is exactly two regional indicator symbols. The number four comes from counting UTF-16 units, not code points. The flag itself is one grapheme cluster made of two code points.</p>

    <h3>The Family Emoji Confusion</h3>
    <p>Myth: “The family emoji is always 8 code points and 20 UTF-16 units.” Reality: only the versions with skin tones applied reach those numbers. The default yellow family emoji is seven code points and eleven UTF-16 units. Most tools and articles still quote the skinned version.</p>

    <h3>The “JavaScript is Broken” Fallacy</h3>
    <p>Myth: “JavaScript string.length is broken.” Reality: it works exactly as designed — it counts UTF-16 code units, not human characters. The web now has Intl.Segmenter for the human count. Both are correct in their own context.</p>

    <h3>The Future</h3>
    <p>As Unicode continues to evolve, new sequences and modifiers will appear. Tools and documentation that lock in “fixed” numbers for emojis will quickly become outdated. The only future-proof approach is to use the official Unicode segmentation rules — exactly what modern browsers provide.</p>

    <p>Understanding these distinctions doesn’t just satisfy curiosity — it leads to better software that works correctly for everyone, everywhere, with any text they choose to write.</p>

    <p class="italic-note">Myths fade. Accurate text handling stays.</p>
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