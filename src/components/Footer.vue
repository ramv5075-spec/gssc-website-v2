<template>
  <footer class="footer-container">

    <!-- TOP ACCENT LINE -->
    <div class="footer-accent-line"></div>

    <div class="footer-inner">

      <!-- LEFT: LOGO + TAGLINE -->
      <div class="footer-left">
        <img src="../assets/images/gssc_logo.jpeg" class="footer-logo" />
        <p class="footer-tagline">World-class short track<br/>speedskating in New Jersey</p>
        <div class="footer-badge">
          <span class="badge-dot"></span>
          Est. 1978
        </div>
      </div>

      <!-- CENTER: MENU + COPYRIGHT -->
      <div class="footer-center">
        <div class="footer-menu-label">Quick Links</div>
        <nav class="footer-menu">
          <a href="/">Home</a>
          <a href="/memberships">Join Us</a>
          <a href="/calendar">Calendar</a>
          <a href="/faq">FAQ</a>
          <a href="/camps">Camps</a>
          <a href="/competitions">Competitions</a>
        </nav>
        <p class="footer-copy">©2025 Garden State Speedskating Club<br/>All rights reserved.</p>
      </div>

      <!-- RIGHT: SOCIALS + CONTACT -->
      <div class="footer-right">
        <div class="footer-menu-label">Connect</div>
        <div class="footer-social-icons">
          <a href="https://www.facebook.com/gardenstatespeedskatingclub" target="_blank" rel="noopener noreferrer" class="social-btn">
            <img src="../assets/facebook.svg" class="social-icon" />
            <span>Facebook</span>
          </a>
          <a href="https://www.instagram.com/reel/DWC9EoJkeu5/?utm_source=ig_web_copy_link" target="_blank" rel="noopener noreferrer" class="social-btn">
            <img src="../assets/instagram.svg" class="social-icon" />
            <span>Instagram</span>
          </a>
        </div>
        <a href="mailto:info@gardenstatespeedskating.com" class="footer-email">
          📧 info@gardenstatespeedskating.com
        </a>
      </div>

    </div>

  </footer>
</template>

<script>
export default {
  name: "FooterSection",
};
</script>

<style scoped>
.footer-container {
  width: 100%;
  background: #1B5E20;
  color: white;
}

/* Green shimmer top line */
.footer-accent-line {
  height: 4px;
  background: linear-gradient(90deg, #6ab446, #4a7d30, #6ab446);
  background-size: 200% 100%;
  animation: shimmer 3s ease infinite;
}

@keyframes shimmer {
  0%   { background-position: 0% 0%; }
  100% { background-position: 200% 0%; }
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 56px 72px 48px;
  gap: 40px;
}

/* LEFT */
.footer-left {
  width: 24%;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.footer-logo {
  width: 120px;
  border-radius: 8px;
}

.footer-tagline {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  color: rgba(255,255,255,0.65);
  line-height: 1.6;
  margin: 0;
}

.footer-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 100px;
  padding: 5px 12px;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: rgba(255,255,255,0.8);
  width: fit-content;
}

.badge-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #6ab446;
}

/* CENTER */
.footer-center {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.footer-menu-label {
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #6ab446;
  margin-bottom: 4px;
}

.footer-menu {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 28px;
}

.footer-menu a {
  color: rgba(255,255,255,0.75);
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-menu a:hover { color: #6ab446; }

.footer-copy {
  font-family: "Inter", sans-serif;
  font-size: 12px;
  color: rgba(255,255,255,0.4);
  margin: 0;
  line-height: 1.6;
}

/* RIGHT */
.footer-right {
  width: 24%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: flex-end;
}

.footer-social-icons {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.social-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 8px;
  padding: 8px 14px;
  text-decoration: none;
  color: rgba(255,255,255,0.8);
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 500;
  transition: background 0.2s ease, color 0.2s ease;
  min-width: 140px;
}

.social-btn:hover {
  background: rgba(106,180,70,0.2);
  border-color: rgba(106,180,70,0.4);
  color: #ffffff;
}

.social-icon { width: 20px; height: 20px; }

.footer-email {
  font-family: "Inter", sans-serif;
  font-size: 12px;
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  transition: color 0.2s ease;
  text-align: right;
}

.footer-email:hover { color: #6ab446; }

/* MOBILE */
@media (max-width: 768px) {
  .footer-inner {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 40px 24px 36px;
    gap: 36px;
  }

  .footer-left,
  .footer-right {
    width: 100%;
    align-items: center;
  }

  .footer-center { width: 100%; }

  .footer-logo { width: 100px; margin: 0 auto; }

  .footer-menu { gap: 8px 20px; }

  .footer-right { align-items: center; }

  .social-btn { min-width: 160px; justify-content: center; }

  .footer-email { text-align: center; }
}
</style>
