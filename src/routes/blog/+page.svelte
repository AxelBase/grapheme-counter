<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'What Are Grapheme Clusters and Why Do They Matter?',
      description: 'Understanding the difference between code points, UTF-16 units, and what humans actually perceive as a single character.'
    },
    {
      href: '/blog/posts/post2',
      title: 'Why JavaScript string.length Lies to You',
      description: 'How emojis, flags, and combining marks break the classic .length property — and why it’s not a bug.'
    },
    {
      href: '/blog/posts/post3',
      title: 'The Truth About the Family Emoji',
      description: 'Why "man-woman-girl-boy" is 7 code points (not 8) and 11 UTF-16 units (not 20) — the real Unicode rules explained.'
    },
    {
      href: '/blog/posts/post4',
      title: 'Flags, Skin Tones, and ZWJ Sequences',
      description: 'How regional indicator symbols, Fitzpatrick modifiers, and Zero Width Joiners create single visible characters from multiple code points.'
    },
    {
      href: '/blog/posts/post5',
      title: 'Grapheme Clusters vs Code Points vs Bytes',
      description: 'A complete comparison: when to use each metric for validation, storage limits, display, and API constraints.'
    },
    {
      href: '/blog/posts/post6',
      title: 'How Modern Browsers Count Characters Correctly',
      description: 'The role of Intl.Segmenter and why it’s now the gold standard for accurate text length in Unicode.'
    },
    {
      href: '/blog/posts/post7',
      title: 'Common Myths in Character Counting',
      description: 'Debunking outdated tools and blog posts that still report incorrect counts for complex emojis and text.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | Grapheme Cluster Counter Insights</title>
  <meta name="description" content="Deep dives into Unicode, grapheme clusters, emoji composition, and why accurate character counting matters in modern applications." />
</svelte:head>

<div class="container py-5 blog-index">
  <header class="text-center mb-5">
    <h1 class="display-4 fw-bold mb-4 text-gradient">
      Blog: Unicode & Real Character Counting
    </h1>
    <p class="lead text-muted col-lg-8 mx-auto">
      Technical articles explaining how modern text really works — from combining marks and ZWJ sequences to flag emojis and skin tone modifiers.
      Everything you need to understand why this tool shows the <em>correct</em> numbers.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}"
        class="glass-card post-card h-100 text-decoration-none border-0 shadow-sm"
      >
        <div class="card-body d-flex flex-column">
          <h2 class="h5 fw-bold text-primary mb-3">{post.title}</h2>
          <p class="text-muted flex-grow-1 small">{post.description}</p>
          <span class="read-more mt-3 text-primary fw-semibold">
            Read article →
          </span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    min-height: 100vh;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
  }

  .post-card {
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    /* Removed hardcoded background, relies on glass-card class from app.css */
    border-radius: 1rem;
    padding: 1.5rem; /* Added padding to replace Bootstrap card-body default padding */
  }

  .post-card:hover {
    transform: translateY(-8px);
    /* Increased shadow for better visibility, and removed !important */
    box-shadow: 0 12px 30px rgba(0,0,0,0.12); 
  }

  .read-more {
    opacity: 0.9;
    transition: all 0.2s;
    color: var(--ocean-accent); /* Use CSS variable for primary/accent color */
  }

  .post-card:hover .read-more {
    opacity: 1;
    transform: translateX(6px);
  }

  /* Adjustments for the inner content to look like a card body */
  .card-body {
    padding: 0;
  }
</style>