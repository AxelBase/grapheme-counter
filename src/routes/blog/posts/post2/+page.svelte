<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Why JavaScript string.length Lies to You | Grapheme Counter Blog</title>
  <meta name="description" content="Discover why JavaScript's built-in string.length returns incorrect results for emojis, flags, and accented characters — and what the correct solution is." />
  <meta property="og:title" content="Why JavaScript string.length Lies to You" />
  <meta property="og:description" content="The surprising truth about how JavaScript counts characters in Unicode text and why it often doesn't match what users see." />
  <meta property="og:url" content="{base}/blog/posts/post2" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Why JavaScript string.length Lies to You</p>
  </div>

  <article class="prose">
    <h1>Why JavaScript string.length Lies to You</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>For over twenty years, JavaScript developers have used string.length to count characters. It worked perfectly for English text using only basic Latin letters. But the moment someone types an emoji, an accented character, or a flag, the result becomes completely wrong. This isn’t a bug in JavaScript — it’s a deliberate design based on how text encoding from the 1990s.</p>

    <p>JavaScript strings are stored as sequences of UTF-16 code units. Each unit is 16 bits, which was enough for most characters when the web was young. But Unicode grew far beyond that limit. Characters outside the Basic Multilingual Plane — including nearly all emojis — require two code units instead of one. This means a single visible emoji can take up two, four, or even ten positions in a JavaScript string.</p>

    <h2>The Most Common Surprise</h2>
    <p>Type a flag emoji into any browser console and run .length. You’ll get 4, even though you clearly see only one flag. Do the same with a family emoji and you might get 11, 20, or more — depending on skin tones. Even the simple letter e with a combining accent returns 2 instead of 1. These results feel like lies, but they’re actually following the rules of UTF-16 encoding perfectly.</p>

    <h3>What Developers Get Wrong</h3>
    <p>Many applications still use string.length for validation: limiting usernames to 15 characters, truncating tweets, or enforcing message length. When users with international names or emoji in their display name hit these limits unexpectedly, they blame the platform — but the real issue is using the wrong measurement for modern text.</p>

    <h3>The Correct Modern Approach</h3>
    <p>Today, the web has a proper solution: the Internationalization API’s Segmenter. This built-in browser feature understands the full Unicode grapheme cluster rules and returns exactly what a human would count. It knows that a base character plus three combining marks is still one visible character. It understands that a man, woman, girl, boy, and three invisible joiners form a single family emoji.</p>

    <h2>Moving Forward</h2>
    <p>Accurate character counting is no longer optional. As text becomes more diverse and expressive, systems that rely on outdated methods will increasingly fail their users. The good news is that the solution is now built into every modern browser and easy to use. Tools like this one exist to help developers and users alike understand the true length of text in the Unicode era.</p>

    <p class="italic-note">The future of text handling is here — and it counts characters the way people do.</p>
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