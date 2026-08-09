<template>
  <div>
    <div class="schedule-page">

      <!-- HERO BANNER — full width like other pages -->
      <div class="schedule-hero-banner">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="hero-tag">
            <span class="tag-dot"></span>
            Garden State Speedskating
          </div>
          <h1 class="hero-title">Calendar</h1>
          <p class="hero-sub">Stay up to date with practices, events and competitions</p>
        </div>
        <!-- Bottom bar -->
        <div class="hero-bottom-bar">
          <div class="hero-bar-item">
            <span class="bar-icon">📅</span>
            <span class="bar-text">Live Schedule</span>
          </div>
          <div class="hero-bar-divider"></div>
          <div class="hero-bar-item">
            <span class="bar-icon">🕐</span>
            <span class="bar-text">Eastern Time (ET)</span>
          </div>
          <div class="hero-bar-divider"></div>
          <div class="hero-bar-item">
            <span class="bar-icon">🔄</span>
            <span class="bar-text">Auto-Updated</span>
          </div>
          <div class="hero-bar-divider"></div>
          <div class="hero-bar-item">
            <span class="bar-icon">📍</span>
            <span class="bar-text">New Jersey, USA</span>
          </div>
        </div>
      </div>

      <!-- CALENDAR SECTION -->
      <div class="calendar-section">

        <!-- Section header -->
        <div class="cal-header" data-aos="fade-up" data-aos-duration="600">
          <div class="eyebrow-row">
            <span class="eyebrow-line"></span>
            <span class="eyebrow-text">Stay Updated</span>
            <span class="eyebrow-line"></span>
          </div>
          <h2 class="cal-title">GSSC <span class="title-accent">Schedule</span></h2>
          <p class="cal-sub">All confirmed schedules are displayed below for easy planning.</p>
        </div>

        <!-- Combined Calendar — both seasons merged -->
        <div class="calendar-card" data-aos="fade-up" data-aos-duration="700">

          <div class="calendar-card-header">
            <div class="calendar-card-title">
              <div class="cal-dot"></div>
              GSS Live Calendar
            </div>
            <span class="cal-live-badge">● Live</span>
          </div>

          <div class="calendar-wrapper">
            <iframe
              src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FNew_York&showPrint=0&src=Y19kNjI2MzE4Mjc3ODA3MmFlMTE1OTEyOTI0ZDVlODY0NDJiOGRkYTE4MTc3M2FlYjg0MTAyZTBmMjY2NzQ2NjE2QGdyb3VwLmNhbGVuZGFyLmdvb2dsZS5jb20&src=c24wdGM2ZmRqOXQzajlkZW8wZzVyZ2lzNG9AZ3JvdXAuY2FsZW5kYXIuZ29vZ2xlLmNvbQ&color=%237cb342&color=%233f51b5"
              style="border:0;"
              frameborder="0"
              scrolling="no"
              class="calendar-iframe"
            ></iframe>
          </div>

        </div>

        <!-- Button -->
        <div class="btn-row" data-aos="fade-up" data-aos-duration="500">
          <a
            class="add-btn"
            href="https://calendar.google.com/calendar/u/0/r?cid=sn0tc6fdj9t3j9deo0g5rgis4o@group.calendar.google.com"
            target="_blank"
            rel="noreferrer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Add to Google Calendar
          </a>
        </div>

      </div>

    </div>

    <Footer />
  </div>
</template>

<script>
import Footer from '../components/Footer.vue';
export default {
  name: "ScheduleView",
  components: { Footer }
};
</script>

<style scoped>
.schedule-page {
  width: 100%;
  background: #ffffff;
  box-sizing: border-box;
}

/* ─── HERO BANNER — full width, no padding ─── */
.schedule-hero-banner {
  position: relative;
  margin-top: 72px;
  width: 100%;
  height: 280px;
  background: linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #388E3C 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
}

/* Background pattern */
.schedule-hero-banner::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 50%, rgba(255,255,255,0.06) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255,255,255,0.04) 0%, transparent 40%);
  pointer-events: none;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(0,0,0,0.2) 0%,
    transparent 60%
  );
}

.hero-content {
  position: relative;
  z-index: 2;
  padding: 0 72px;
  padding-bottom: 52px; /* room for bottom bar */
}

/* Tag pill */
.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 100px;
  padding: 6px 14px;
  font-family: "Inter", sans-serif;
  font-size: 11px; font-weight: 600;
  letter-spacing: 2px; text-transform: uppercase;
  color: rgba(255,255,255,0.85);
  margin-bottom: 14px;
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
  font-weight: 900; font-size: 64px;
  color: #ffffff; margin: 0 0 10px;
  line-height: 1; letter-spacing: -2px;
  text-shadow: 0 2px 20px rgba(0,0,0,0.2);
}

.hero-sub {
  font-family: "Inter", sans-serif;
  font-size: 16px; color: rgba(255,255,255,0.75);
  margin: 0;
}

/* Bottom frosted bar */
.hero-bottom-bar {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  background: rgba(0,0,0,0.25);
  backdrop-filter: blur(8px);
  display: flex; align-items: center;
  padding: 14px 72px; z-index: 10;
}

.hero-bar-item {
  display: flex; align-items: center;
  gap: 8px; flex: 1; justify-content: center;
}

.bar-icon { font-size: 15px; }

.bar-text {
  font-family: "Inter", sans-serif;
  font-size: 13px; font-weight: 600;
  color: rgba(255,255,255,0.9);
}

.hero-bar-divider {
  width: 1px; height: 22px;
  background: rgba(255,255,255,0.2);
  flex-shrink: 0;
}

/* ─── CALENDAR SECTION ─── */
.calendar-section {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 48px 40px 60px;
  box-sizing: border-box;
}

/* HEADER */
.cal-header {
  text-align: center;
  margin-bottom: 32px;
}

.eyebrow-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 16px;
}

.eyebrow-line { width: 48px; height: 1px; background: rgba(106,180,70,0.25); }

.eyebrow-text {
  font-family: "Inter", sans-serif;
  font-size: 11px; font-weight: 600;
  letter-spacing: 3px; text-transform: uppercase;
  color: rgba(106,180,70,0.6);
}

.cal-title {
  font-family: "Inter", sans-serif;
  font-weight: 800; font-size: 36px;
  color: #1a1a1a; margin: 0 0 10px;
}

.title-accent { color: #6ab446; }

.cal-sub {
  font-family: "Inter", sans-serif;
  font-size: 15px; color: #666666;
  margin: 0;
}

/* CALENDAR CARD */
.calendar-card {
  width: 100%;
  border-radius: 16px;
  border: 1px solid #c8e6a0;
  overflow: hidden;
  box-shadow: 0 8px 40px rgba(42,51,60,0.08);
  background: #ffffff;
}

.calendar-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  background: #1B5E20;
}

.calendar-card-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px; font-weight: 600;
  color: #ffffff;
}

.cal-dot {
  width: 10px; height: 10px;
  border-radius: 50%;
  background: #6ab446;
  box-shadow: 0 0 0 3px rgba(106,180,70,0.3);
}

.cal-live-badge {
  font-family: "Inter", sans-serif;
  font-size: 11px; font-weight: 600;
  color: #6ab446;
  background: rgba(106,180,70,0.15);
  border: 1px solid rgba(106,180,70,0.3);
  padding: 3px 10px;
  border-radius: 20px;
}

.calendar-wrapper {
  position: relative;
  width: 100%;
  padding-top: 65%;
}

.calendar-iframe {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  border: 0; display: block;
}

/* BUTTON */
.btn-row {
  margin-top: 24px;
  width: 100%;
  display: flex;
  justify-content: center;
}

.add-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 28px;
  border: none;
  border-radius: 10px;
  background: #6ab446;
  color: #ffffff;
  font-family: "Inter", sans-serif;
  font-size: 13px; font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(106,180,70,0.35);
  transition: background 0.2s ease, transform 0.2s ease;
}

.add-btn:hover {
  background: #4a7d30;
  transform: translateY(-2px);
}

/* ─── MOBILE ─── */
@media (max-width: 768px) {
  .schedule-hero-banner { height: 220px; }
  .hero-content { padding: 0 20px; padding-bottom: 52px; }
  .hero-title { font-size: 44px; }
  .hero-sub { font-size: 13px; }
  .hero-bottom-bar { padding: 10px 16px; }
  .bar-text { font-size: 11px; }

  .calendar-section { padding: 32px 16px 48px; }
  .cal-title { font-size: 26px; }
  .calendar-card { border-radius: 12px; }
  .calendar-wrapper { padding-top: 130%; }
  .add-btn { width: 100%; justify-content: center; padding: 14px; }
}
</style>