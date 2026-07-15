<template>
  <div class="champion-wrapper">

    <!-- ═══════════════ DESKTOP ═══════════════ -->
    <div class="desktop-only">
      <div class="champions-container">

        <div class="eyebrow-row" data-aos="fade-down" data-aos-duration="600">
          <span class="eyebrow-line"></span>
          <span class="eyebrow-text">Club Highlights</span>
          <span class="eyebrow-line"></span>
        </div>

        <div class="champions-content">

          <div class="img-side" data-aos="fade-right" data-aos-duration="800">
            <div class="img-wrapper">
              <div class="trophy-ring-outer"></div>
              <div class="trophy-ring-inner"></div>
              <img :src="Trophy" class="champions-img" />
            </div>
            <div class="trophy-stat">
              <span class="trophy-stat-num">🥈 2nd</span>
              <span class="trophy-stat-lbl">Nationwide 2026</span>
            </div>
          </div>

          <div class="champions-text">
            <span class="section-label" data-aos="fade-left" data-aos-duration="600">GSS in Action</span>
            <h2 class="champion-title" data-aos="fade-left" data-aos-duration="700">
              Where Speed Meets<br /><span class="title-accent">Passion</span>
            </h2>

            <p class="champion-desc" data-aos="fade-up" data-aos-duration="600">
              At Garden State Speedskating, we believe every skater has the potential to excel.
              From beginner sessions on the ice to nationally competing athletes, GSS cultivates
              a community built on speed, discipline, and the pure thrill of short track racing.
              Here's a selected list of recent achievements:
            </p>

            <div class="ranking-banner" data-aos="fade-up" data-aos-duration="600">
              <div class="banner-left">
                <span class="banner-medal">🥈</span>
                <div>
                  <div class="banner-title">2026 US Age Group National Championship</div>
                  <div class="banner-sub">Overall Club Ranking: 2nd Place Nationwide</div>
                </div>
              </div>
              <div class="banner-badge">Top Club</div>
            </div>

            <div class="achievements-group" data-aos="fade-up" data-aos-duration="700">
              <div class="achievements-heading">
                <span>🏆</span>
                2026 US Age Group National Championship Individual Achievements:
              </div>
              <div class="achievements-list">
                <div class="achievement-item" v-for="(a, i) in achievements" :key="a.title">
                  <div class="achievement-dot"></div>
                  <div>
                    <span class="achievement-title">{{ a.title }}</span>
                    <span class="achievement-result"> — {{ a.result }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════ MOBILE ═══════════════ -->
    <div class="mobile-only">
      <div class="champions-mobile-card">

        <div class="mobile-eyebrow" data-aos="fade-down" data-aos-duration="500">
          <span class="eyebrow-line"></span>
          <span class="eyebrow-text">Achievements</span>
          <span class="eyebrow-line"></span>
        </div>

        <div class="mobile-img-wrapper" data-aos="zoom-in" data-aos-duration="700">
          <div class="trophy-ring"></div>
          <img :src="Trophy" class="champions-mobile-img" />
        </div>

        <span class="section-label" data-aos="fade-up" data-aos-duration="500">GSS in Action</span>
        <h2 class="champion-mobile-title" data-aos="fade-up" data-aos-duration="600">
          Where Speed Meets<br /><span class="title-accent">Passion</span>
        </h2>

        <p class="champion-mobile-desc" data-aos="fade-up" data-aos-duration="600">
          At Garden State Speedskating, we believe every skater has the potential to excel.
          From beginner sessions on the ice to nationally competing athletes, GSS cultivates
          a community built on speed, discipline, and the pure thrill of short track racing.
          Here's a selected list of recent achievements:
        </p>

        <div class="ranking-banner mobile-banner" data-aos="fade-up" data-aos-duration="600">
          <span class="banner-medal">🥈</span>
          <div>
            <div class="banner-title">2026 US Age Group National Championship</div>
            <div class="banner-sub">Overall Club Ranking: 2nd Place Nationwide</div>
          </div>
        </div>

        <div class="achievements-group" data-aos="fade-up" data-aos-duration="700">
          <div class="achievements-heading">
            <span class="heading-icon">🏆</span>
            2026 Individual Achievements:
          </div>
          <div class="achievements-list mobile-achievements-list">
            <div class="achievement-item" v-for="(a, i) in achievements" :key="a.title">
              <div class="achievement-dot"></div>
              <div>
                <span class="achievement-title">{{ a.title }}</span>
                <span class="achievement-result"> — {{ a.result }}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script>
import Trophy from '../assets/trophy.svg';

export default {
  name: "Champions",
  data() {
    return {
      Trophy,
      achievements: [
        { title: "Junior E Women's Overall",  result: "National Champion (Age 10 and under)" },
        { title: "Junior E Women's 700m",     result: "1st Place (Age 10 and under)" },
        { title: "Junior E Women's 500m",     result: "1st Place (Age 10 and under)" },
        { title: "Junior E Women's 333m",     result: "1st Place & 3rd Place (Age 10 and under)" },
        { title: "Junior E Men's 700m",       result: "3rd Place (Age 10 and under)" },
        { title: "Junior D Women's Overall",  result: "Silver Medal (Age 11–12)" },
        { title: "Junior D Women's 1000m",    result: "2nd Place (Age 11–12)" },
        { title: "Junior D Women's 777m",     result: "2nd Place & 3rd Place (Age 11–12)" },
        { title: "Junior D Women's 500m",     result: "2nd Place (Age 11–12)" },
        { title: "Junior D Men's 500m",       result: "3rd Place (Age 11–12)" },
      ]
    };
  }
};
</script>

<style scoped>
.desktop-only { display: block; }
.mobile-only  { display: none;  }
@media (max-width: 768px) {
  .desktop-only { display: none;  }
  .mobile-only  { display: block; }
}

/* ═══ DESKTOP ═══ */
.champions-container {
  background: #ffffff;
  padding: 48px 72px;
  position: relative;
  overflow: hidden;
  border-top: 1px solid #e8f5e0;
  border-bottom: 1px solid #e8f5e0;
}

/* Subtle green glow */
.champions-container::before {
  content: '';
  position: absolute;
  top: -80px; left: -80px;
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
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: rgba(106,180,70,0.6);
  white-space: nowrap;
}

.champions-content {
  display: flex;
  align-items: flex-start;
  gap: 56px;
  position: relative;
  z-index: 1;
}

.img-side {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.img-wrapper {
  position: relative;
  width: 200px; height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.trophy-ring-outer {
  position: absolute;
  inset: -12px;
  border-radius: 50%;
  border: 2px solid rgba(106,180,70,0.2);
  animation: ring-pulse 3s ease-in-out infinite;
}

.trophy-ring-inner {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #f3fae8;
  border: 2px solid #c8e6a0;
  box-shadow: 0 8px 32px rgba(106,180,70,0.1);
}

@keyframes ring-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%       { transform: scale(1.06); opacity: 0.35; }
}

.champions-img {
  width: 150px; height: auto;
  position: relative; z-index: 1;
  filter: drop-shadow(0 6px 12px rgba(106,180,70,0.2));
  transition: transform 0.3s ease;
}

.img-wrapper:hover .champions-img { transform: translateY(-6px) scale(1.04); }

.trophy-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #1B5E20;
  border-radius: 12px;
  padding: 10px 20px;
  min-width: 140px;
}

.trophy-stat-num {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 2px;
}

.trophy-stat-lbl {
  font-family: "Inter", sans-serif;
  font-size: 11px;
  color: rgba(255,255,255,0.6);
}

.champions-text { flex: 1; min-width: 0; }

.section-label {
  display: inline-block;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #6ab446;
  margin-bottom: 10px;
}

.champion-title {
  font-family: "Inter", sans-serif;
  font-size: 36px;
  font-weight: 700;
  color: #1a1a1a;
  line-height: 1.15;
  margin: 0 0 16px;
}

.title-accent { color: #6ab446; }

.champion-desc {
  font-family: "Inter", sans-serif;
  font-size: 15px;
  color: #555555;
  line-height: 1.75;
  margin-bottom: 20px;
}

.ranking-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1B5E20;
  color: #ffffff;
  padding: 14px 18px;
  border-radius: 12px;
  margin-bottom: 18px;
  gap: 12px;
}

.banner-left { display: flex; align-items: center; gap: 12px; }
.banner-medal { font-size: 24px; flex-shrink: 0; }

.banner-title {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 2px;
}

.banner-sub {
  font-family: "Inter", sans-serif;
  font-size: 12px;
  color: rgba(255,255,255,0.6);
}

.banner-badge {
  background: #6ab446;
  color: #ffffff;
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 20px;
  white-space: nowrap;
  flex-shrink: 0;
}

.achievements-group {
  background: #f3fae8;
  border: 1px solid #c8e6a0;
  border-radius: 14px;
  padding: 18px 20px;
  margin-bottom: 18px;
  position: relative;
  overflow: hidden;
}

.achievements-group::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, #6ab446, #1B5E20);
}

.achievements-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 700;
  color: #1B5E20;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid #c8e6a0;
}

.achievements-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 24px;
}

.achievement-item { display: flex; align-items: flex-start; gap: 8px; }

.achievement-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #6ab446;
  flex-shrink: 0;
  margin-top: 5px;
}

.achievement-title {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: #1a1a1a;
}

.achievement-result {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  color: #555555;
}

/* ═══ MOBILE ═══ */
.champions-mobile-card {
  background: #ffffff;
  border-top: 1px solid #e8f5e0;
  border-bottom: 1px solid #e8f5e0;
  padding: 32px 20px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.champions-mobile-card::before {
  content: '';
  position: absolute;
  top: -60px; right: -60px;
  width: 200px; height: 200px;
  background: radial-gradient(circle, rgba(106,180,70,0.08) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.mobile-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.mobile-img-wrapper {
  position: relative;
  width: 140px; height: 140px;
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.trophy-ring {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 2px solid rgba(106,180,70,0.25);
  animation: ring-pulse 2.5s ease-in-out infinite;
}

.mobile-img-wrapper::before {
  content: '';
  position: absolute; inset: 0;
  background: #f3fae8;
  border-radius: 50%;
  border: 2px solid #c8e6a0;
  box-shadow: 0 6px 24px rgba(106,180,70,0.1);
}

.champions-mobile-img {
  width: 96px; height: auto;
  position: relative; z-index: 1;
  filter: drop-shadow(0 4px 8px rgba(106,180,70,0.18));
}

.champion-mobile-title {
  font-family: "Inter", sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #1a1a1a;
  line-height: 1.2;
  margin-bottom: 14px;
}

.champion-mobile-desc {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  color: #555555;
  line-height: 1.7;
  margin-bottom: 18px;
  text-align: left;
}

.mobile-banner {
  justify-content: flex-start !important;
  text-align: left;
}

.mobile-achievements-list { grid-template-columns: 1fr !important; }

.heading-icon { font-size: 14px; }
</style>
