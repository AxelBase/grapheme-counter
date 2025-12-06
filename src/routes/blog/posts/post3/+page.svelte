<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>The Truth About the Family Emoji | Grapheme Counter Blog</title>
  <meta name="description" content="Why the family emoji shows 7 code points and 11 UTF-16 units — the real Unicode composition rules explained clearly." />
  <meta property="og:title" content="The Truth About the Family Emoji" />
  <meta property="og:description" content="Clear explanation of why man-woman-girl-boy emoji is technically 7 code points and 11 UTF-16 units, not 8 and 20 as many sources claim." />
  <meta property="og:url" content="{base}/blog/posts/post3" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>The Truth About the Family Emoji</p>
  </div>

  <article class="prose">
    <h1>The Truth About the Family Emoji</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>One of the most misunderstood emojis in Unicode is the family: man, woman, girl, and boy standing together. Many websites and tools claim it uses eight code points and twenty UTF-16 units. The truth is simpler and more precise: the plain family emoji without any skin tones is exactly seven code points and eleven UTF-16 units. Understanding why reveals how modern emoji composition really works.</p>

    <p>The family emoji is built using a special invisible character called a Zero Width Joiner, abbreviated ZWJ. This character tells the system to combine separate emojis into one meaningful unit. For the default family, the sequence is: man emoji, ZWJ, woman emoji, ZWJ, girl emoji, ZWJ, boy emoji. That’s four people plus three invisible joiners — exactly seven code points total.</p>

    <h2>Why the Confusion Exists</h2>
    <p>The myth of eight code points and twenty units comes from testing the skinned version of the family, where each person has a skin tone modifier. When skin tones are applied, each modifier adds one more code point per person, and the total jumps significantly. But the default yellow-tone family — the one most keyboards insert — has no skin modifiers at all.</p>

    <h3>How UTF-16 Affects the Count</h3>
    <p>Every emoji character except the ZWJ requires two UTF-16 code units because they live outside the Basic Multilingual Plane. The three ZWJ characters use only one unit each. This gives us four times two plus three times one, which equals eleven UTF-16 units total. This is the correct behavior, not a mistake.</p>

    <h3>Why This Matters</h3>
    <p>Understanding the real composition helps developers make better decisions about text storage, validation, and display. It also explains why accurate tools sometimes show different numbers than outdated websites — they’re following the actual Unicode standard, not repeating old myths.</p>

    <h2>The Bottom Line</h2>
    <p>The plain family emoji is one grapheme cluster, seven code points, eleven UTF-16 units, and twenty-five UTF-8 bytes. When skin tones are added, those numbers increase — but the default version remains elegantly simple. Tools that report different values for the plain emoji are simply using the correct, current Unicode rules.</p>

    <p class="italic-note">Accuracy in text measurement starts with understanding how things are really built.</p>
  </article>
</div>

<style>
  .post-layout { max-width: 800px; padding:2rem 1rem 4rem; margin:0 auto; }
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