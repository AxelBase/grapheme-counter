<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Flags, Skin Tones, and ZWJ Sequences | Grapheme Counter Blog</title>
  <meta name="description" content="How flag emojis, skin tone modifiers, and Zero Width Joiners work together to create single visible characters from multiple code points." />
  <meta property="og:title" content="Flags, Skin Tones, and ZWJ Sequences" />
  <meta property="og:description" content="The hidden mechanics behind flag emojis, diverse people emojis, and complex sequences that appear as one character." />
  <meta property="og:url" content="{base}/blog/posts/post4" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Flags, Skin Tones, and ZWJ Sequences</p>
  </div>

  <article class="prose">
    <h1>Flags, Skin Tones, and ZWJ Sequences</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>Some of the most surprising character counts come from three special Unicode features: regional indicator symbols that make flags, Fitzpatrick skin tone modifiers, and Zero Width Joiners that glue everything together. Each of these was designed to let people express themselves more richly — but they also dramatically change how text length is calculated.</p>

    <p>Country flags are not single characters stored in a font. Instead, they are created by combining two regional indicator letters. For example, the flag of Japan is made from the letters J and P placed side by side. When a system sees these two letters in sequence, it replaces them with the single flag. The result is one visible flag, two code points, four UTF-16 units, and eight UTF-8 bytes — all for what every user sees as one character.</p>

    <h2>Skin Tone Modifiers</h2>
    <p>When emojis representing people were first introduced, they used a default yellow tone. To support real human diversity, Unicode added five skin tone modifiers that can be attached to hands, faces, and full-body figures. Each modifier is a separate code point that follows the base emoji. A single person with dark skin tone therefore becomes two code points that must stay together to display correctly.</p>

    <h3>Combining Everything</h3>
    <p>The most complex emojis use all three mechanisms at once. A woman with medium-dark skin tone holding hands with a boy with light skin tone uses ZWJ to connect them, plus separate skin modifiers for each person. What appears as one beautiful image is actually seven or more code points working in perfect coordination.</p>

    <h3>Why Joiners Are Invisible</h3>
    <p>Zero Width Joiner has no width and no visible glyph. Its only job is to tell the text rendering engine: “treat these separate emojis as one single unit.” Without it, the family would appear as four separate people standing apart. With it, they become one family — and one grapheme cluster.</p>

    <h2>The Result</h2>
    <p>These innovations make digital communication more inclusive and expressive than ever before. But they also mean that any system still counting “characters” the old way will be dramatically wrong. A single flag, a person with skin tone, or a joined family are all one thing to a human — and should be counted as one by software.</p>

    <p class="italic-note">True inclusivity in text isn’t just about what we display — it’s about measuring it correctly too.</p>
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