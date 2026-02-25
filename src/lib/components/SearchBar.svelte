<script>
  import { searchSite } from "$lib/data/searchIndex.js";

  let query = $state("");
  let results = $state([]);
  let open = $state(false);
  let inputEl;

  function onInput() {
    results = searchSite(query);
    open = query.length > 0;
  }

  function close() {
    open = false;
    query = "";
    results = [];
  }

  function handleKeydown(e) {
    if (e.key === "Escape") close();
  }

  function clickOutside(node, callback) {
    function handleClick(event) {
      if (node && !node.contains(event.target)) callback();
    }
    document.addEventListener("click", handleClick, true);
    return {
      destroy() {
        document.removeEventListener("click", handleClick, true);
      },
    };
  }
</script>

<div class="search-wrap" use:clickOutside={close} role="search">
  <label for="site-search" class="sr-only">Search site</label>
  <div class="search-input-wrap">
    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
    <input
      id="site-search"
      type="search"
      bind:value={query}
      oninput={onInput}
      onkeydown={handleKeydown}
      onfocus={() => query && (open = true)}
      placeholder="Search..."
      autocomplete="off"
      class="search-input"
      bind:this={inputEl}
    />
  </div>
  {#if open && results.length > 0}
    <ul class="search-results" role="listbox">
      {#each results as item (item.href)}
        <li role="option">
          <a href={item.href} class="search-result-link" onclick={close}>
            {item.title}
          </a>
        </li>
      {/each}
    </ul>
  {:else if open && query.length > 0 && results.length === 0}
    <div class="search-results search-no-results">No results</div>
  {/if}
</div>

<style>
  .search-wrap {
    position: relative;
    display: flex;
    align-items: center;
    max-width: 200px;
  }

  .search-input-wrap {
    position: relative;
    display: flex;
    align-items: center;
  }

  .search-icon {
    position: absolute;
    left: 0.6rem;
    width: 1.1rem;
    height: 1.1rem;
    color: rgba(255, 255, 255, 0.6);
    pointer-events: none;
  }

  .search-input {
    font-family: "Bull", monospace;
    font-size: 0.95rem;
    color: white;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 6px;
    padding: 0.4rem 0.5rem 0.4rem 2rem;
    min-width: 140px;
    width: 100%;
  }

  .search-input::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }

  .search-input:focus {
    outline: none;
    border-color: #dc0d40;
    background: rgba(255, 255, 255, 0.15);
  }

  .search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    margin: 0.25rem 0 0 0;
    padding: 0.25rem 0;
    background: rgba(0, 22, 43, 0.98);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 8px;
    list-style: none;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    z-index: 30;
    max-height: 280px;
    overflow-y: auto;
  }

  .search-result-link {
    display: block;
    padding: 0.5rem 1rem;
    color: white;
    text-decoration: none;
    font-size: 0.95rem;
  }

  .search-result-link:hover {
    background: rgba(220, 13, 64, 0.25);
    color: #fff;
  }

  .search-no-results {
    padding: 0.75rem 1rem;
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.9rem;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
</style>
