<script>
  import Hero from "$lib/components/Hero.svelte";
  import contactBg from "$lib/assets/Events/Alamein-Airshow-24/alameinairshow-team.jpg";
</script>

<Hero
  title="Contact Us"
  subtitle="Get in touch with the team"
  bg={contactBg}
  parallaxBg={0.5}
  parallaxText={-0.12}
  showFade={false}
  fadeColor="#dc0d40"
/>

<section class="contact-section">
  <h2>Team contacts</h2>
  <div class="contacts">
    <div class="contact-card">
      <p class="name">Eng. Mohamed Ragab</p>
      <p class="title">Co-Founder & President</p>
      <a href="mailto:momahrous@edu.aau.at">momahrous@edu.aau.at</a>
    </div>
    <div class="contact-card">
      <p class="name">Eng. Omar Ossama</p>
      <p class="title">Team Leader</p>
      <a href="mailto:O.Sharaf0255@student.aast.edu">O.Sharaf0255@student.aast.edu</a>
    </div>
  </div>

  <div class="general-email">
    <span class="general-email-label">
      <svg class="envelope-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
      Team email
    </span>
    <a href="mailto:SkyXperts@aast.edu">SkyXperts@aast.edu</a>
  </div>

  <h2>Follow us</h2>
  <div class="socials">
    <a href="https://www.linkedin.com/company/skyxperts-co/" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn">
      <svg class="social-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
      <span>LinkedIn</span>
    </a>
    <a href="https://www.facebook.com/share/17QyRryGJz/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook">
      <svg class="social-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
      <span>Facebook</span>
    </a>
    <a href="https://www.instagram.com/skyxperts.co?igsh=Mnh0eWttOW9kbjh1" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Instagram">
      <svg class="social-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
      <span>Instagram</span>
    </a>
    <a href="https://www.tiktok.com/@skyxperts?_r=1&_t=ZS-93ul78kuNxF" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="TikTok">
      <svg class="social-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
      </svg>
      <span>TikTok</span>
    </a>
  </div>
</section>

<style>
  .contact-section {
    padding: 4rem 2rem;
    max-width: 900px;
    margin: 0 auto;
    background-color: #00162b;
    color: #fff;
  }

  .contact-section h2 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    margin-top: 2.5rem;
  }

  .contact-section h2:first-of-type {
    margin-top: 0;
  }

  .general-email {
    padding: 1.25rem 1.5rem;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    margin-top: 2rem;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .general-email-label {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1rem;
    font-variation-settings: "wght" 220;
  }

  .general-email .envelope-icon {
    width: 1.25rem;
    height: 1.25rem;
    color: #dc0d40;
    flex-shrink: 0;
  }

  .general-email a {
    color: #dc0d40;
    font-size: 1.05rem;
  }

  .general-email a:hover {
    text-decoration: underline;
  }

  .contacts {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    margin-bottom: 1rem;
  }

  .contact-card {
    flex: 1;
    min-width: 240px;
    padding: 1.5rem;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .contact-card .name {
    font-size: 1.2rem;
    font-variation-settings: "wght" 220;
    margin: 0 0 0.25rem 0;
  }

  .contact-card .title {
    color: rgba(255, 255, 255, 0.7);
    margin: 0 0 0.75rem 0;
    font-size: 0.95rem;
  }

  .contact-card a {
    color: #dc0d40;
    font-size: 0.95rem;
  }

  .contact-card a:hover {
    text-decoration: underline;
  }

  .socials {
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .social-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: #fff;
    padding: 0.5rem 1rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 6px;
    transition: background 0.2s;
  }

  .social-link:hover {
    background: rgba(220, 13, 64, 0.4);
  }

  .social-logo {
    width: 1.35rem;
    height: 1.35rem;
    flex-shrink: 0;
  }
</style>
