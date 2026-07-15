<template>
  <div>
    <!-- ═══════════════ DESKTOP ═══════════════ -->
    <div class="desktop-only">

      <!-- FULL WIDTH HERO BANNER -->
      <div class="hero-banner">
        <HomeSlider/>
        <div class="banner-text">
          <div class="hero-tag">
            <span class="tag-dot"></span>
            New Jersey, USA
          </div>
          <h1 class="hero-title">
            Garden State
            <span class="hero-accent">Speedskating</span>
          </h1>
          <p class="hero-sub">World-class short track training · Ages 5 to 70+</p>
          <div class="hero-btns">
            <router-link to="/memberships" class="btn-join">Join Us</router-link>
            <router-link to="/schedule" class="btn-cal">View Calendar</router-link>
          </div>
        </div>
      </div>

      <!-- PAGE SECTIONS -->
      <About/>
      <Champions/>
      <ProudAlumni/>
      <ChampionsGallery/>
      <RinkInfo/>
      <Query/>
      <Footer/>
    </div>

    <!-- ═══════════════ MOBILE ═══════════════ -->
    <div class="mobile-only">

      <!-- FULL WIDTH HERO BANNER -->
      <div class="hero-banner">
        <HomeSlider/>
        <div class="mobile-banner-text">
          <div class="hero-tag">
            <span class="tag-dot"></span>
            New Jersey, USA
          </div>
          <h1 class="mobile-title">
            Garden State<br/>
            <span class="hero-accent">Speedskating</span>
          </h1>
          <div class="mobile-btns">
            <router-link to="/memberships" class="btn-join">Join Us</router-link>
            <router-link to="/schedule" class="btn-cal">Calendar</router-link>
          </div>
        </div>
      </div>

      <!-- PAGE SECTIONS -->
      <About/>
      <Champions/>
      <ProudAlumni/>
      <ChampionsGallery/>
      <RinkInfo/>
      <Query/>
      <Footer/>
    </div>
  </div>
</template>

<script>
import HomeSlider from "../components/HomeSlider.vue";
import About from "../components/About.vue";
import Champions from "../components/Champion.vue";
import ProudAlumni from "../components/ProudAlumni.vue";
import ChampionsGallery from "../components/ChampionsGallery.vue";
import RinkInfo from '../components/RinkInfo.vue';
import Query from '../components/Query.vue';
import Footer from '../components/Footer.vue';

export default {
  name: "HomeView",
  components: {
    HomeSlider, About, Champions,
    ProudAlumni, ChampionsGallery,
    RinkInfo, Query, Footer
  }
};
</script>

<style>
.desktop-only { display: block; }
.mobile-only  { display: none;  }
@media (max-width: 768px) {
  .desktop-only { display: none; }
  .mobile-only  { display: block; }
}

/* ═══════════════════════════
   HERO BANNER
═══════════════════════════ */
.hero-banner {
  position: relative;
  margin-top: 72px;
  width: 100%;
  overflow: hidden;
  background: #111;
}

/* Desktop text overlay — left side */
.banner-text {
  position: absolute;
  top: 0; left: 0; bottom: 52px;
  width: 45%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 24px 0 52px;
  z-index: 20;
}

/* Mobile text overlay — bottom */
.mobile-banner-text {
  position: absolute;
  bottom: 60px;
  left: 18px; right: 18px;
  z-index: 20;
}

/* TAG */
.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(106,180,70,0.2);
  border: 1px solid rgba(106,180,70,0.55);
  border-radius: 100px;
  padding: 6px 14px;
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: #6ab446;
  margin-bottom: 12px;
  width: fit-content;
  backdrop-filter: blur(4px);
}

.tag-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #6ab446;
  animation: pulse-dot 2s infinite;
  flex-shrink: 0;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.5; transform: scale(0.8); }
}

/* DESKTOP TITLE */
.hero-title {
  font-family: "Inter", sans-serif;
  font-weight: 900;
  font-size: 60px;
  line-height: 1.0;
  color: #ffffff;
  text-shadow: 0 2px 24px rgba(0,0,0,0.5);
  margin: 0 0 10px;
  display: flex;
  flex-direction: column;
}

/* MOBILE TITLE */
.mobile-title {
  font-family: "Inter", sans-serif;
  font-weight: 900;
  font-size: 28px;
  line-height: 1.1;
  color: #ffffff;
  text-shadow: 0 2px 16px rgba(0,0,0,0.6);
  margin: 0 0 14px;
}

.hero-accent { color: #6ab446; display: block; }

/* SUBTITLE */
.hero-sub {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  color: rgba(255,255,255,0.85);
  margin: 0 0 28px;
  text-shadow: 0 1px 8px rgba(0,0,0,0.4);
  line-height: 1.6;
}

/* BUTTONS */
.hero-btns, .mobile-btns {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.btn-join {
  display: inline-flex;
  align-items: center;
  padding: 12px 28px;
  background: #6ab446;
  color: #ffffff;
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 20px rgba(106,180,70,0.45);
  transition: background 0.2s ease, transform 0.2s ease;
  white-space: nowrap;
}

.btn-join:hover { background: #4a7d30; transform: translateY(-2px); }

.btn-cal {
  display: inline-flex;
  align-items: center;
  padding: 12px 28px;
  background: rgba(255,255,255,0.15);
  color: #ffffff;
  border: 1.5px solid rgba(255,255,255,0.6);
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  backdrop-filter: blur(6px);
  transition: background 0.2s ease;
  white-space: nowrap;
}

.btn-cal:hover { background: rgba(255,255,255,0.28); }

/* Mobile button sizes */
.mobile-btns .btn-join,
.mobile-btns .btn-cal {
  padding: 10px 20px;
  font-size: 13px;
  border-radius: 8px;
}
</style>
