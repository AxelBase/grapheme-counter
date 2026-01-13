<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { slide } from 'svelte/transition';
  import { onMount } from 'svelte';

  // --- Buy Me A Coffee + Bitcoin Logic ---
  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }

  // --- Theme Logic ---
  let isDarkMode = false;

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    const theme = isDarkMode ? 'dark' : 'light';
    document.body.setAttribute('data-bs-theme', theme);
  }

  onMount(() => {
    // Optional: auto-detect system dark mode preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      // toggleTheme(); // uncomment if you want auto dark mode
    }
  });
</script>

<header class="fixed-top p-3 w-100" style="pointer-events: none; z-index: 1040;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm"
       style="pointer-events: auto; max-width: 1320px;">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-brand-logo" />
        <span class="fw-bold fs-5 brand-text">AxelBase</span>
      </a>

      <div class="position-relative ms-2 ms-md-3" use:clickOutside on:click_outside={closeDropdown}>
        <button
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <i class="bi bi-cup-hot-fill coffee-icon"></i>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div 
            class="bmac-dropdown glass mt-2" 
            transition:slide={{ duration: 300 }}
          >
            <a 
              href="https://buymeacoffee.com/axelbase" 
              target="_blank" 
              rel="noopener noreferrer"
              on:click={closeDropdown}
            >
              <span class="amount">$3</span> One Coffee
            </a>
            <a 
              href="https://buymeacoffee.com/axelbase" 
              target="_blank" 
              rel="noopener noreferrer"
              on:click={closeDropdown}
            >
              <span class="amount">$5</span> Two Coffees
            </a>
            <a 
              href="https://buymeacoffee.com/axelbase" 
              target="_blank" 
              rel="noopener noreferrer"
              on:click={closeDropdown}
            >
              <span class="amount">$10</span> Three Coffees
            </a>

            <a 
              href="https://buymeacoffee.com/axelbase" 
              target="_blank" 
              rel="noopener noreferrer"
              on:click={closeDropdown}
              class="custom-amount"
            >
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount"
            >
              Buy via Crypto (Bitcoin)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <div class="d-flex align-items-center gap-2">
      <ul class="nav d-none d-lg-flex align-items-center gap-1 m-0">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
        <li><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
      </ul>

      <button class="btn btn-theme-toggle ms-2" on:click={toggleTheme} aria-label="Toggle Dark Mode">
        {#if isDarkMode}
          <i class="bi bi-moon-stars-fill text-info"></i>
        {:else}
          <i class="bi bi-sun-fill text-warning"></i>
        {/if}
      </button>

      <button
        class="btn d-lg-none border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mobileNav"
        aria-label="Toggle navigation menu"
      >
        <i class="bi bi-grid-fill fs-3" style="color: var(--ocean-primary);"></i>
      </button>
    </div>
  </nav>
</header>

<main class="container py-4" style="margin-top: 80px;">
  <slot />
</main>

<footer class="glass border-top py-3 mt-auto">
  <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center small text-muted">
    <span>© {new Date().getFullYear()} AxelBase Grapheme Cluster Counter</span>
    <div class="d-flex gap-3 mt-2 mt-sm-0">
      <a href="{base}/privacy" class="footer-link">Privacy</a>
      <a href="{base}/terms" class="footer-link">Terms</a>
    </div>
  </div>
</footer>

<style>
  /* Logo */
  .navbar-brand-logo { height: 32px; width: auto; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
  .logo-group:hover .navbar-brand-logo { transform: rotate(15deg) scale(1.1); }
  .brand-text { color: var(--color-text-main); letter-spacing: -0.5px; }

  /* Nav Links */
  .nav-link-custom { position: relative; padding: 0.5rem 1rem; color: var(--color-text-muted); font-weight: 600; transition: color 0.3s; }
  .nav-link-custom:hover { color: var(--ocean-accent); }
  .nav-link-custom::after { content: ''; position: absolute; width: 0; height: 3px; bottom: 0; left: 50%; background-color: var(--ocean-accent); transition: all 0.3s ease; transform: translateX(-50%); border-radius: 2px; }
  .nav-link-custom:hover::after { width: 60%; }

  /* === Buy Me a Coffee Button & Dropdown (from File 1 - adapted) === */
  .bmac-button {
    background: var(--ocean-primary);
    color: white;
    font-size: 0.95rem;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(29, 51, 74, 0.3);
  }

  .bmac-button:hover {
    background: var(--ocean-accent);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(29, 51, 74, 0.4);
  }

  .coffee-icon {
    animation: steam 3s infinite ease-out;
  }

  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 240px;
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    box-shadow: var(--glass-shadow);
    overflow: hidden;
    z-index: 1000;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.98rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(41, 128, 185, 0.15);
    color: var(--ocean-accent);
    padding-left: 28px;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--ocean-accent);
    font-size: 1.1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--ocean-accent);
    border-top: 1px solid var(--glass-border);
    justify-content: center !important;
  }

  /* Theme Toggle */
  .btn-theme-toggle {
    width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
    background: rgba(255,255,255,0.2); border: 1px solid var(--glass-border); border-radius: 50%;
  }
  .btn-theme-toggle:hover { background: rgba(255,255,255,0.4); transform: rotate(15deg); }

  /* Footer */
  .footer-link { color: var(--color-text-muted); transition: color 0.2s; }
  .footer-link:hover { color: var(--ocean-accent); }

  @keyframes steam { 
    0% { opacity: 0; transform: translateY(0); } 
    50% { opacity: 1; transform: translateY(-3px); } 
    100% { opacity: 0; transform: translateY(-6px); } 
  }
</style>