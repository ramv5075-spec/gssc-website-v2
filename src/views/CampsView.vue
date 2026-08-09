<template>
  <div>

    <!-- ─── HERO ─── -->
    <div class="hero-section">
      <div class="hero">
        <img class="hero-img" src="../assets/images/image10.jpg" alt="Camps banner" />
        <div class="hero-overlay"></div>

        <!-- Left content -->
        <div class="hero-content">
          <div class="hero-tag">
            <span class="tag-dot"></span>
            Garden State Speedskating
          </div>
          <h1 class="hero-title">Camps</h1>
          <p class="hero-sub">Focused training to accelerate your progress</p>
          <a
            href="https://www.usspeedskating.org/2026-gss-international-short-track-summer-camp"
            target="_blank"
            rel="noopener noreferrer"
            class="hero-cta"
          >
            View Summer Camp →
          </a>
        </div>

        <!-- Bottom bar REMOVED - dynamic content changes -->
      </div>
    </div>

    <!-- ─── PAGE CONTENT ─── -->
    <div class="camps-page">

      <!-- INTRO -->
      <div class="intro">
        <div class="intro-left">
          <div class="eyebrow-row" data-aos="fade-down" data-aos-duration="600">
            <span class="eyebrow-line"></span>
            <span class="eyebrow-text">About Camps</span>
            <span class="eyebrow-line"></span>
          </div>

          <p class="kicker" data-aos="fade-right" data-aos-duration="600">Camps</p>
          <h1 class="headline" data-aos="fade-right" data-aos-duration="700">
            Skating Camps That<br /><span class="headline-accent">Accelerate Learning</span>
          </h1>

          <p class="lead" data-aos="fade-up" data-aos-duration="600">
            Our skating camps are short-term, focused programs designed to help skaters improve
            specific skills in a supportive and structured environment. Camps are ideal for skaters
            who want extra practice, faster progress, or exposure to new techniques.
          </p>

          <h3 class="subhead" data-aos="fade-up" data-aos-duration="500">Who Are Camps For?</h3>

          <ul class="bullets" data-aos="fade-up" data-aos-duration="600">
            <li><span class="bullet-dot"></span>Beginners looking to build confidence</li>
            <li><span class="bullet-dot"></span>Intermediate skaters refining techniques</li>
            <li><span class="bullet-dot"></span>Skaters preparing for competition at every level</li>
          </ul>
        </div>
      </div>

      <!-- UPCOMING CAMPS -->
      <div class="upcoming">
        <div class="upcoming-header" data-aos="fade-up" data-aos-duration="600">
          <h2 class="upcoming-title">
            Upcoming Camps
            <span v-if="camps.length" class="camps-count">{{ camps.length }}</span>
          </h2>
          <div class="upcoming-divider"></div>
        </div>

        <!-- EMPTY STATE -->
        <div v-if="camps.length === 0" class="empty-box" data-aos="zoom-in" data-aos-duration="600">
          <div class="empty-center">
            <div class="empty-icon-wrap">
              <img class="empty-icon" src="../assets/camp-empty.png" alt="No camps" />
            </div>
            <div class="empty-main">No camps scheduled yet</div>
            <div class="empty-sub">Upcoming camps will appear here once they are available.</div>
          </div>
        </div>

        <!-- CARDS -->
        <div v-else class="grid">
          <a
            class="card"
            v-for="(c, idx) in camps"
            :key="idx"
            :href="c.link"
            target="_blank"
            rel="noopener noreferrer"
            data-aos="fade-up"
            data-aos-duration="600"
            :data-aos-delay="idx * 100"
          >
            <div class="card-img-wrapper">
              <img class="card-img" :src="c.image" :alt="c.title" />
              <div class="card-img-overlay"></div>
              <div class="card-badge">{{ c.duration }}</div>
              <!-- Register button overlay -->
              <div class="card-register-overlay">
                <span class="register-btn">Learn More →</span>
              </div>
            </div>
            <div class="card-body">
              <div class="card-title">{{ c.title }}</div>
              <div class="meta">
                <div class="meta-row"><span class="meta-icon">👥</span><span>{{ c.level }}</span></div>
                <div class="meta-row"><span class="meta-icon">📅</span><span>{{ c.date }}</span></div>
                <div class="meta-row"><span class="meta-icon">⏱</span><span>{{ c.duration }}</span></div>
              </div>
              <div class="card-link-hint">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                  <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Click to register
              </div>
            </div>
          </a>
        </div>
      </div>

    </div>

    <Footer/>
  </div>
</template>

<script>
import Footer from '@/components/Footer.vue';

export default {
  name: "CampsView",
  components: { Footer },
  data() {
    return {
      camps: [
        {
          title: "2026 GSS International Short Track Development Summer Camp",
          level: "Beginner – Intermediate (6–14 yrs)",
          date: "July 5–11, 2026",
          duration: "1 Week",
          image: require("../assets/images/image2.jpg"),
          link: "https://www.usspeedskating.org/2026-gss-international-short-track-summer-camp",
        },
      ],
    };
  },
};
</script>

<style scoped>
/* ─── HERO ─── */
.hero-section {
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
  width: 100%; height: 420px;
  object-fit: cover; display: block;
  transition: transform 6s ease;
}

.hero:hover .hero-img { transform: scale(1.03); }

.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(
    105deg,
    rgba(10,20,10,0.85) 0%,
    rgba(10,20,10,0.5) 50%,
    rgba(10,20,10,0.05) 100%
  );
}

.hero-content {
  position: absolute;
  left: 48px; top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

/* Green tag pill */
.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(106,180,70,0.2);
  border: 1px solid rgba(106,180,70,0.5);
  border-radius: 100px;
  padding: 6px 14px;
  font-family: "Inter", sans-serif;
  font-size: 11px; font-weight: 600;
  letter-spacing: 2px; text-transform: uppercase;
  color: #6ab446;
  margin-bottom: 14px;
  backdrop-filter: blur(4px);
  width: fit-content;
}

.tag-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #6ab446;
  animation: pulse-dot 2s infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.5; transform: scale(0.8); }
}

.hero-title {
  font-family: "Inter", sans-serif;
  font-weight: 900; font-size: 72px;
  color: #ffffff; margin: 0 0 10px;
  line-height: 1; letter-spacing: -2px;
  text-shadow: 0 2px 20px rgba(0,0,0,0.4);
}

.hero-sub {
  font-family: "Inter", sans-serif;
  font-size: 16px; color: rgba(255,255,255,0.7);
  margin: 0 0 24px;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: #6ab446;
  color: #ffffff;
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px; font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 20px rgba(106,180,70,0.4);
  transition: background 0.2s ease, transform 0.2s ease;
}

.hero-cta:hover { background: #4a7d30; transform: translateY(-2px); }

/* Bottom frosted bar */
.hero-bottom-bar {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  background: rgba(27,94,32,0.75);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  padding: 14px 48px;
  z-index: 10;
}

.hero-bar-item {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  justify-content: center;
}

.bar-icon { font-size: 16px; }

.bar-skate-icon {
  width: 22px; height: 22px;
  object-fit: contain;
  mix-blend-mode: lighten;
  filter: brightness(10);
}

.bar-text {
  font-family: "Inter", sans-serif;
  font-size: 13px; font-weight: 600;
  color: rgba(255,255,255,0.9);
}

.hero-bar-divider {
  width: 1px; height: 24px;
  background: rgba(255,255,255,0.2);
  flex-shrink: 0;
}

/* ─── PAGE ─── */
.camps-page {
  padding: 40px 40px 60px;
  max-width: 1200px;
  margin: 0 auto;
}

.intro {
  display: flex;
  justify-content: space-between;
  gap: 48px; margin-top: 16px;
  align-items: flex-start;
}

.intro-left { flex: 1; min-width: 0; }

.eyebrow-row {
  display: flex; align-items: center;
  gap: 12px; margin-bottom: 16px;
}

.eyebrow-line { flex: 1; height: 1px; background: rgba(106,180,70,0.25); }

.eyebrow-text {
  font-family: "Inter", sans-serif;
  font-size: 11px; font-weight: 600;
  letter-spacing: 3px; text-transform: uppercase;
  color: rgba(106,180,70,0.6); white-space: nowrap;
}

.kicker {
  font-family: "Inter", sans-serif;
  font-size: 13px; font-weight: 600;
  color: #6ab446; margin: 0 0 8px;
  letter-spacing: 1px; text-transform: uppercase;
}

.headline {
  font-family: "Inter", sans-serif;
  font-size: 36px; font-weight: 800;
  color: #1a1a1a; margin: 0 0 16px; line-height: 1.15;
}

.headline-accent { color: #6ab446; }

.lead {
  font-family: "Inter", sans-serif;
  font-size: 15px; color: #666;
  line-height: 1.75; margin: 0 0 20px;
}

.subhead {
  font-family: "Inter", sans-serif;
  font-size: 15px; font-weight: 700;
  color: #1a1a1a; margin: 0 0 12px;
}

.bullets { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }

.bullets li {
  display: flex; align-items: center; gap: 10px;
  font-family: "Inter", sans-serif; font-size: 14px; color: #666;
}

.bullet-dot { width: 8px; height: 8px; border-radius: 50%; background: #6ab446; flex-shrink: 0; }

.intro-right { width: 280px; flex-shrink: 0; }

.illus-wrapper {
  background: #f3fae8;
  border: 1px solid #c8e6a0;
  border-radius: 20px; padding: 24px;
  display: flex; align-items: center; justify-content: center;
}

.illus { width: 200px; height: auto; }

/* UPCOMING */
.upcoming { margin-top: 48px; }
.upcoming-header { margin-bottom: 24px; }

.upcoming-title {
  font-family: "Inter", sans-serif;
  font-size: 22px; font-weight: 800;
  color: #1a1a1a; margin: 0 0 12px;
  display: flex; align-items: center; gap: 10px;
}

.camps-count {
  background: #6ab446; color: #ffffff;
  font-size: 13px; font-weight: 700;
  padding: 2px 10px; border-radius: 20px;
  font-family: "Inter", sans-serif;
}

.upcoming-divider {
  height: 2px;
  background: linear-gradient(90deg, #6ab446 0%, transparent 60%);
  border-radius: 2px;
}

.empty-box {
  border: 1.5px dashed #c8e6a0;
  border-radius: 16px; height: 320px;
  display: flex; align-items: center; justify-content: center;
  background: #f3fae8;
}

.empty-center { text-align: center; }

.empty-icon-wrap {
  width: 60px; height: 60px; border-radius: 12px;
  background: #ffffff; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  display: inline-flex; align-items: center; justify-content: center;
  margin-bottom: 14px;
}

.empty-icon { width: 28px; height: 28px; }

.empty-main {
  font-family: "Inter", sans-serif; font-weight: 700;
  font-size: 16px; color: #1a1a1a; margin-bottom: 6px;
}

.empty-sub {
  font-family: "Inter", sans-serif; font-size: 13px;
  color: #888; max-width: 280px; margin: 0 auto; line-height: 1.5;
}

/* GRID CARDS — now <a> tags */
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }

.card {
  border: 1px solid #e8f5e0;
  border-radius: 16px; overflow: hidden;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(42,51,60,0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  text-decoration: none; /* remove link underline */
  display: block;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 32px rgba(106,180,70,0.15);
  border-color: #c8e6a0;
}

.card-img-wrapper { position: relative; overflow: hidden; }

.card-img {
  width: 100%; height: 200px;
  object-fit: cover; display: block;
  transition: transform 0.4s ease;
}

.card:hover .card-img { transform: scale(1.05); }

.card-img-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(27,94,32,0.5) 0%, transparent 60%);
}

.card-badge {
  position: absolute; top: 12px; right: 12px;
  background: #6ab446; color: #ffffff;
  font-family: "Inter", sans-serif;
  font-size: 11px; font-weight: 700;
  padding: 4px 10px; border-radius: 20px;
}

/* Register overlay on hover */
.card-register-overlay {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card:hover .card-register-overlay { opacity: 1; }

.register-btn {
  background: #6ab446;
  color: #ffffff;
  font-family: "Inter", sans-serif;
  font-size: 14px; font-weight: 700;
  padding: 10px 24px; border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
}

.card-body { padding: 16px; }

.card-title {
  font-family: "Inter", sans-serif;
  font-size: 14px; font-weight: 700;
  color: #1a1a1a; margin-bottom: 12px; line-height: 1.4;
}

.meta { display: flex; flex-direction: column; gap: 7px; }

.meta-row {
  display: flex; gap: 8px; align-items: center;
  font-family: "Inter", sans-serif; font-size: 12px; color: #888888;
}

.meta-icon { font-size: 13px; flex-shrink: 0; }

/* External link hint */
.card-link-hint {
  display: flex; align-items: center; gap: 5px;
  margin-top: 12px; padding-top: 12px;
  border-top: 1px solid #e8f5e0;
  font-family: "Inter", sans-serif;
  font-size: 12px; font-weight: 600;
  color: #6ab446;
}

@media (max-width: 768px) {
  .hero-section { margin-top: 72px; }
  .hero-img { height: 300px; }
  .hero-title { font-size: 48px; letter-spacing: -1px; }
  .hero-content { left: 20px; transform: translateY(-55%); }
  .hero-sub { font-size: 13px; margin-bottom: 16px; }
  .hero-cta { padding: 10px 18px; font-size: 13px; }
  .hero-bottom-bar { padding: 10px 16px; }
  .bar-text { font-size: 11px; }
  .camps-page { padding: 24px 16px 48px; }
  .intro { flex-direction: column; gap: 24px; }
  .headline { font-size: 26px; }
  .intro-right { width: 100%; }
  .illus-wrapper { max-width: 260px; margin: 0 auto; }
  .illus { width: 160px; }
  .grid { grid-template-columns: 1fr; gap: 16px; }
  .empty-box { height: 280px; }
}
</style>
