<template>
  <div class="about-wrapper">

    <!-- ═══════════════ DESKTOP ═══════════════ -->
    <div class="desktop-only">
      <div class="about-container">

        <div class="eyebrow-row" data-aos="fade-down" data-aos-duration="600">
          <span class="eyebrow-line"></span>
          <span class="eyebrow-text">Our Story</span>
          <span class="eyebrow-line"></span>
        </div>

        <div class="hero-row">
          <div class="hero-left">
            <span class="section-label" data-aos="fade-right" data-aos-duration="600">About</span>
            <h1 class="about-title" data-aos="fade-right" data-aos-duration="700">
              Garden State<br /><span class="title-accent">Speedskating</span>
            </h1>

            <p class="about-intro" data-aos="fade-up" data-aos-duration="700">
              Garden State Speedskating (GSS) offers a year-round speedskating program for beginners
              to nationally competing athletes in the greater New Jersey, New York metropolitan area,
              and eastern Pennsylvania area. Our skaters are aged from 5 through 70+.
            </p>

            <p class="about-desc" data-aos="fade-up" data-aos-duration="700">
              <strong>Garden State Speedskating ("GSS")</strong> was founded in 1978 by parents and
              friends of speed skating to foster its growth through coaching and instruction for club
              members of all ages and abilities — and to provide a development hub for future champion
              skaters. Initially called Metropolitan Speed Skating Association, after few lean years and
              a name change to Garden State Speed Skating Club in 1992, it is today one of the largest
              speedskating clubs on the east coast. GSS is a member of the Middle Atlantic Skating
              Association ("MASA"), covering CT, NJ and lower NY — a regional association under
              US Speedskating ("USS").
            </p>

            <div class="nonprofit-badge" data-aos="fade-up" data-aos-duration="600">
              <span class="badge-icon">🏅</span>
              <span>GSSC is a <strong>501(c)3 nonprofit organization</strong> — personal and corporate donations may be tax-deductible.</span>
            </div>
          </div>

          <div class="hero-right" data-aos="fade-left" data-aos-duration="900">
            <div class="image-stack">
              <div class="img-decoration"></div>
              <div class="img-corner-tl"></div>
              <div class="img-corner-br"></div>
              <div class="img-frame">
                <transition name="fade">
                  <img :key="currentSlide" :src="slideImages[currentSlide]" alt="Speed Skating Action" class="hero-img" />
                </transition>
                <div class="slide-dots">
                  <span v-for="(img, i) in slideImages" :key="i" class="dot" :class="{ active: i === currentSlide }" @click="currentSlide = i"></span>
                </div>
                <div class="img-label">GSS in Action</div>
              </div>
            </div>
          </div>
        </div>

        <!-- STATS ROW -->
        <div class="stats-row" data-aos="fade-up" data-aos-duration="700">
          <div class="stat-item" v-for="(s, i) in stats" :key="s.num" data-aos="zoom-in" data-aos-duration="500">
            <span class="stat-num">{{ s.num }}</span>
            <span class="stat-label">{{ s.label }}</span>
          </div>
        </div>

      </div>
    </div>

    <!-- ═══════════════ MOBILE ═══════════════ -->
    <div class="mobile-only">
      <div class="about-mobile-container">

        <div class="mobile-eyebrow" data-aos="fade-down" data-aos-duration="500">
          <span class="eyebrow-line-sm"></span>
          <span class="eyebrow-text-sm">Our Story</span>
          <span class="eyebrow-line-sm"></span>
        </div>

        <span class="section-label" data-aos="fade-right" data-aos-duration="500">About</span>
        <h2 class="about-heading-mobile" data-aos="fade-up" data-aos-duration="600">
          Garden State<br /><span class="title-accent">Speedskating</span>
        </h2>

        <div class="mobile-hero-img-wrapper" data-aos="zoom-in" data-aos-duration="700">
          <transition name="fade">
            <img :key="currentSlide" :src="slideImages[currentSlide]" alt="Speed Skating Action" class="mobile-hero-img" />
          </transition>
          <div class="slide-dots">
            <span v-for="(img, i) in slideImages" :key="i" class="dot" :class="{ active: i === currentSlide }" @click="currentSlide = i"></span>
          </div>
          <div class="img-label">GSS in Action</div>
        </div>

        <p class="about-desc-mobile" data-aos="fade-up" data-aos-duration="600">
          Garden State Speedskating (GSS) offers a year-round speedskating program for beginners
          to nationally competing athletes in the greater New Jersey, New York metropolitan area,
          and eastern Pennsylvania area. Our skaters are aged from 5 through 70+.
        </p>

        <p class="about-desc-mobile" data-aos="fade-up" data-aos-duration="600">
          <strong>GSS</strong> was founded in 1978 to foster the growth of speedskating through
          coaching and instruction for all ages and abilities. Initially called Metropolitan Speed
          Skating Association, it became Garden State Speed Skating Club in 1992 and is today one
          of the largest speedskating clubs on the east coast. GSS is a member of MASA, a regional
          association under US Speedskating ("USS").
        </p>

        <div class="nonprofit-badge-mobile" data-aos="fade-up" data-aos-duration="500">
          🏅 GSSC is a <strong>501(c)3 nonprofit</strong> — donations may be tax-deductible.
        </div>

        <div class="mobile-stats">
          <div class="stat-item" v-for="(s, i) in stats" :key="s.num" data-aos="zoom-in" data-aos-duration="500">
            <span class="stat-num">{{ s.num }}</span>
            <span class="stat-label">{{ s.label }}</span>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: "About",
  data() {
    return {
      currentSlide: 0,
      slideTimer: null,
      slideImages: [
        require('../assets/images/image1.jpg'),
        require('../assets/images/image2.jpg'),
        require('../assets/images/image3.jpg'),
        require('../assets/images/image4.jpg'),
        require('../assets/images/image5.jpg'),
        require('../assets/images/image6.jpg'),
      ],
      stats: [
        { num: "All Ages",      label: "Everyone can skate" },
        { num: "All Abilities", label: "All levels welcome" },
        { num: "Year-Round",    label: "We skate all year" },
        { num: "Top Club",      label: "In the country" }
      ],
    };
  },
  mounted() { this.startSlideTimer(); },
  beforeDestroy() { clearInterval(this.slideTimer); },
  methods: {
    startSlideTimer() {
      this.slideTimer = setInterval(() => {
        this.currentSlide = (this.currentSlide + 1) % this.slideImages.length;
      }, 3000);
    }
  }
};
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.8s ease;
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
}
.fade-enter { opacity: 0; }
.fade-leave-to { opacity: 0; }

.desktop-only { display: block; }
.mobile-only  { display: none;  }
@media (max-width: 768px) {
  .desktop-only { display: none;  }
  .mobile-only  { display: block; }
}

/* ═══ DESKTOP ═══ */
.about-container {
  padding: 56px 72px 48px;
  background: #ffffff;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid #e8f5e0;
}

/* Subtle green tint top-right */
.about-container::before {
  content: '';
  position: absolute;
  top: -80px; right: -80px;
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(106,180,70,0.06) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.eyebrow-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 32px;
}

.eyebrow-line {
  flex: 1; height: 1px;
  background: rgba(106,180,70,0.25);
}

.eyebrow-text {
  font-family: 'Georgia', serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: rgba(106,180,70,0.6);
  white-space: nowrap;
}

.hero-row {
  display: flex;
  gap: 56px;
  align-items: center;
  margin-bottom: 48px;
}

.hero-left { flex: 1; min-width: 0; }
.hero-right { flex-shrink: 0; width: 400px; }

.image-stack { position: relative; width: 100%; }

.img-decoration {
  position: absolute;
  top: 14px; left: 14px;
  width: 100%; height: 100%;
  border-radius: 16px;
  background: #1B5E20;
  z-index: 0;
}

.img-corner-tl {
  position: absolute;
  top: -8px; left: -8px;
  width: 32px; height: 32px;
  border-top: 3px solid #6ab446;
  border-left: 3px solid #6ab446;
  border-radius: 4px 0 0 0;
  z-index: 3;
}

.img-corner-br {
  position: absolute;
  bottom: -8px; right: -8px;
  width: 32px; height: 32px;
  border-bottom: 3px solid #6ab446;
  border-right: 3px solid #6ab446;
  border-radius: 0 0 4px 0;
  z-index: 3;
}

.img-frame {
  position: relative; z-index: 1;
  border-radius: 16px;
  overflow: hidden;
  border: 4px solid #ffffff;
  box-shadow: 0 12px 40px rgba(42,51,60,0.15);
  height: 310px;
}

.hero-img {
  width: 100%; height: 310px;
  object-fit: cover; display: block;
}

.img-label {
  position: absolute;
  bottom: 14px; left: 14px;
  background: rgba(27,94,32,0.85);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-family: 'Georgia', serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 20px;
  z-index: 10;
}

.slide-dots {
  position: absolute;
  bottom: 14px; right: 14px;
  display: flex; gap: 6px; z-index: 10;
}

.dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: rgba(255,255,255,0.45);
  cursor: pointer;
  transition: background 0.3s ease, transform 0.3s ease;
}

.dot.active { background: #ffffff; transform: scale(1.3); }

.section-label {
  display: inline-block;
  font-family: 'Georgia', serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #6ab446;
  margin-bottom: 12px;
}

.about-title {
  font-family: 'Georgia', serif;
  font-weight: 700;
  font-size: 50px;
  line-height: 1.1;
  color: #1a1a1a;
  margin: 0 0 24px;
}

.title-accent { color: #6ab446; display: block; }

.about-intro {
  font-family: 'Georgia', serif;
  font-size: 18px;
  line-height: 1.8;
  color: #333333;
  text-align: justify;
  margin-bottom: 16px;
}

.about-desc {
  font-family: 'Georgia', serif;
  font-size: 16px;
  line-height: 1.85;
  color: #555555;
  text-align: justify;
  margin-bottom: 24px;
}

.nonprofit-badge {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #f3fae8;
  border: 1px solid #c8e6a0;
  border-radius: 10px;
  padding: 14px 18px;
  font-family: 'Georgia', serif;
  font-size: 14px;
  color: #2A333C;
  line-height: 1.55;
}

.badge-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }

/* STATS ROW — green themed */
.stats-row {
  display: flex;
  background: #1B5E20;
  border-radius: 14px;
  overflow: hidden;
  position: relative;
  z-index: 1;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 16px;
  border-right: 1px solid rgba(255,255,255,0.1);
  transition: background 0.2s ease;
}

.stat-item:hover { background: rgba(255,255,255,0.08); }
.stat-item:last-child { border-right: none; }

.stat-num {
  font-family: 'Georgia', serif;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
  text-align: center;
}

.stat-label {
  font-family: 'Georgia', serif;
  font-size: 12px;
  color: rgba(255,255,255,0.6);
  text-align: center;
  letter-spacing: 0.5px;
}

/* ═══ MOBILE ═══ */
.about-mobile-container {
  background: #ffffff;
  border-bottom: 1px solid #e8f5e0;
  padding: 32px 20px;
  position: relative;
  overflow: hidden;
}

.mobile-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.eyebrow-line-sm { flex: 1; height: 1px; background: rgba(106,180,70,0.25); }

.eyebrow-text-sm {
  font-family: 'Georgia', serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: rgba(106,180,70,0.6);
}

.about-heading-mobile {
  font-family: 'Georgia', serif;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.2;
  color: #1a1a1a;
  margin: 6px 0 20px;
}

.mobile-hero-img-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 20px;
  border: 3px solid #ffffff;
  box-shadow: 0 6px 20px rgba(42,51,60,0.12);
  height: 200px;
}

.mobile-hero-img {
  width: 100%; height: 200px;
  object-fit: cover; display: block;
}

.about-desc-mobile {
  font-family: 'Georgia', serif;
  font-size: 15px;
  line-height: 1.8;
  color: #555555;
  text-align: justify;
  margin-bottom: 14px;
}

.nonprofit-badge-mobile {
  background: #f3fae8;
  border: 1px solid #c8e6a0;
  border-radius: 10px;
  padding: 12px 16px;
  font-family: 'Georgia', serif;
  font-size: 13px;
  color: #2A333C;
  line-height: 1.55;
  margin-bottom: 24px;
}

.mobile-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.mobile-stats .stat-item {
  background: #1B5E20;
  border-radius: 10px;
  padding: 16px 10px;
  border-right: none;
}

.mobile-stats .stat-item:hover { background: #2E7D32; }
</style>
