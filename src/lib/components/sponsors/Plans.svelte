<script>
  /** Replace with your team's sponsorship proposal URL (e.g. Google Doc or PDF) */
  const sponsorshipProposalUrl = "https://drive.google.com/file/d/10_wttGAoMAc07P4ZDqBBo2PTTLTERNHw/view?utm_source=qr_code&utm_medium=social&utm_content=link_in_bio&fbclid=PAZnRzaAP9nGFleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAafArsr01U3Urr3crWWFchiQAJA3zyVZAHuwk6ega2wDIuaIHVvZLuI-Dw1LgQ_aem_0C8Otdg8m9rB-pVej_CU3w";
</script>

<main>
  <h1>Sponsorship</h1>
  <p class="tagline">Get started with your sponsorship today.</p>
  <a href={sponsorshipProposalUrl} target="_blank" rel="noopener noreferrer" class="proposal-link">View our sponsorship proposal</a>
</main>

<style>
  main {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    position: relative;
    min-height: 100svh;
    width: 100%;
    padding-top: clamp(4rem, 10vh, 8rem);

    h1 {
      color: white;
      font-size: clamp(2rem, -13rem + 26.6667vw, 7rem);
      font-synthesis: none;
      margin: 0;
    }

    .tagline {
      color: rgba(255, 255, 255, 0.85);
      font-size: clamp(1.1rem, 1rem + 0.27vw, 1.25rem);
      margin: 1rem 0 0 0;
    }

    .proposal-link {
      display: inline-block;
      color: #dc0d40;
      font-size: clamp(1.1rem, 1rem + 0.27vw, 1.25rem);
      padding: 0.75rem 1.5rem;
      border: 2px solid #dc0d40;
      border-radius: 8px;
      transition: background 0.2s, color 0.2s;
      margin-top: 1.5rem;
    }

    .proposal-link:hover {
      background: #dc0d40;
      color: #fff;
    }
  }
</style>
