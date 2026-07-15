<template>
  <div class="membership-page">

    <!-- ─── HERO BANNER ─── -->
    <div class="membership-banner-container">
      <div class="hero">
        <img class="hero-img" src="../assets/images/image8.jpg" alt="Join Us banner" />
        <div class="hero-overlay"></div>

        <!-- Left content -->
        <div class="hero-content">
          <span class="hero-eyebrow">Garden State Speedskating</span>
          <h1 class="hero-title">JOIN US</h1>
          <p class="hero-sub">Start your speedskating journey today</p>
        </div>

        <!-- Floating stat cards REMOVED per Jimmy's request -->
      </div>
    </div>

    <!-- ─── REGISTRATION SECTION ─── -->
    <div class="registration-container">
      <div class="reg-eyebrow" data-aos="fade-down" data-aos-duration="600">
        <span class="eyebrow-line"></span>
        <span class="eyebrow-text">Membership</span>
        <span class="eyebrow-line"></span>
      </div>

      <h2 class="registration-title" data-aos="fade-up" data-aos-duration="700">
        New Member Registration
      </h2>

      <!-- FEATURE PILLS → upgraded to cards -->
      <div class="feature-cards" data-aos="fade-up" data-aos-duration="600">
        <div class="feature-card">
          <!-- <img src="../assets/speedskateicon.png" class="card-icon-img" /> -->
          <span class="card-label">World-Class Coaching</span>
        </div>
        <div class="feature-card">
          <span class="card-icon">🏆</span>
          <span class="card-label">Competition Ready</span>
        </div>
        <div class="feature-card">
          <span class="card-icon">📅</span>
          <span class="card-label">Year-Round Program</span>
        </div>
        <div class="feature-card">
          <span class="card-icon">👨‍👩‍👧</span>
          <span class="card-label">All Ages Welcome</span>
        </div>
      </div>
    </div>

    <!-- ─── MEMBERSHIP TYPES ─── -->
    <div class="membership-types-wrapper" data-aos="fade-up" data-aos-duration="700">
      <MembershipTypes/>
    </div>

    <!-- ─── RENEW MEMBERSHIP ─── -->
    <div class="membership-types-wrapper" data-aos="fade-up" data-aos-duration="700">
      <RenewMembership/>
    </div>

    <Footer/>
  </div>
</template>

<script>
import MembershipTypes from '../components/MembershipTypes.vue';
import Footer from '../components/Footer.vue';
import RenewMembership from '../components/RenewMembership.vue';

export default {
  name: "MembershipPage",
  components: { MembershipTypes, Footer, RenewMembership }
};
</script>

<style scoped>
.membership-page { background: #ffffff; }

/* ─── HERO ─── */
.membership-banner-container {
  margin-top: 72px;
  width: 100%;
  background: #ffffff;
}

.hero {
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 40px rgba(0,0,0,0.12);
}

.hero-img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  display: block;
  transition: transform 8s ease;
}

.hero:hover .hero-img { transform: scale(1.04); }

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    rgba(10,20,10,0.85) 0%,
    rgba(10,20,10,0.55) 50%,
    rgba(10,20,10,0.05) 100%
  );
}

.hero-content {
  position: absolute;
  left: 48px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

.hero-eyebrow {
  display: block;
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.55);
  margin-bottom: 14px;
}

.hero-title {
  font-family: "Inter", sans-serif;
  font-weight: 900;
  font-size: 64px;
  color: #6ab446;
  margin: 0 0 12px;
  line-height: 1;
  letter-spacing: -2px;
  text-shadow: 0 4px 32px rgba(0,0,0,0.5);
}

.hero-green { color: #6ab446; display: inline; }

.hero-sub {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  color: rgba(255,255,255,0.7);
  margin: 0;
}

/* FLOATING STAT CARDS */
.hero-float-cards {
  position: absolute;
  top: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 10;
}

.float-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: 14px;
  padding: 12px 22px;
  text-align: center;
  min-width: 120px;
  transition: background 0.2s ease;
}

.float-card:hover { background: rgba(106,180,70,0.2); }

.float-num {
  display: block;
  font-family: "Inter", sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 2px;
}

.float-lbl {
  display: block;
  font-family: "Inter", sans-serif;
  font-size: 10px;
  font-weight: 500;
  color: rgba(255,255,255,0.5);
  letter-spacing: 1px;
  text-transform: uppercase;
}

/* ─── REGISTRATION ─── */
.registration-container {
  width: 100%;
  text-align: center;
  padding: 32px 20px 24px;
}

.reg-eyebrow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 20px;
}

.eyebrow-line { width: 48px; height: 1px; background: rgba(106,180,70,0.25); }

.eyebrow-text {
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: rgba(106,180,70,0.6);
}

.registration-title {
  font-family: "Inter", sans-serif;
  font-weight: 800;
  font-size: 36px;
  color: #1a1a1a;
  margin-bottom: 24px;
}

/* FEATURE CARDS — upgraded from pills */
.feature-cards {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 16px;
  max-width: 900px;
  margin: 0 auto;
}

.feature-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f3fae8;
  border: 1px solid #c8e6a0;
  border-radius: 14px;
  padding: 16px 24px;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #1B5E20;
  transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, #6ab446, #1B5E20);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.feature-card:hover {
  background: #e8f5e0;
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(106,180,70,0.15);
}

.feature-card:hover::before { opacity: 1; }

.card-icon { font-size: 22px; }

.card-icon-img {
  width: 24px;
  height: 24px;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.card-label {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #1B5E20;
}

/* ─── WRAPPERS ─── */
.membership-types-wrapper { padding: 0 40px 40px; }

/* ─── MOBILE ─── */
@media (max-width: 768px) {
  .membership-banner-container {
    margin-top: 72px;
  }

  .hero-img { height: 300px; }
  .hero { border-radius: 0; }
  .hero-content { left: 22px; }
  .hero-title { font-size: 56px; letter-spacing: -1px; }
  .hero-eyebrow { font-size: 9px; letter-spacing: 2px; }
  .hero-sub { font-size: 13px; }

  /* Hide float cards on mobile */
  .hero-float-cards { display: none; }

  .registration-container { padding: 36px 16px 20px; }
  .registration-title { font-size: 26px; margin-bottom: 24px; }

  .feature-cards { gap: 10px; }
  .feature-card { padding: 12px 16px; font-size: 13px; border-radius: 10px; }
  .card-icon { font-size: 18px; }
  .card-icon-img { width: 20px; height: 20px; }

  .membership-types-wrapper {
    padding-left: 16px;
    padding-right: 16px;
    padding-bottom: 32px;
  }
}
</style>
