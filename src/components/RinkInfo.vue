<template>
  <div class="rink-wrapper">

    <!-- ═══════════════ DESKTOP ═══════════════ -->
    <div class="desktop-only">
      <div class="rinkContainer">

        <!-- LEFT SIDE -->
        <div class="rink-left">

          <div class="eyebrow-row" data-aos="fade-down" data-aos-duration="600">
            <span class="eyebrow-line"></span>
            <span class="eyebrow-text">Home Ice</span>
            <span class="eyebrow-line"></span>
          </div>

          <span class="section-label" data-aos="fade-right" data-aos-duration="600">Locations</span>
          <h2 class="headerStyle" data-aos="fade-right" data-aos-duration="700">Our Rinks</h2>
          <p class="subtext" data-aos="fade-up" data-aos-duration="600">
            The Garden State Speedskating Club's home ice is at the following arenas across New Jersey:
          </p>

          <div class="rink-cards" data-aos="fade-up" data-aos-duration="600">
            <div
              class="rink-card"
              v-for="(rink, i) in rinks"
              :key="i"
              :class="{ active: activeRink === i }"
              @click="selectRink(i)"
            >
              <div class="rink-number" :class="{ 'rink-number-active': activeRink === i }">{{ i + 1 }}</div>
              <div class="rink-card-body">
                <div class="rink-name">{{ rink.name }}</div>
                <div class="rink-address">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right:5px;flex-shrink:0;margin-top:1px">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  {{ rink.address }}
                </div>
              </div>
              <svg class="rink-card-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
          </div>

          <div class="info-pills" data-aos="fade-up" data-aos-duration="500">
            <div class="info-pill">⛸️ Short Track Ice</div>
            <div class="info-pill">📍 3 NJ Locations</div>
          </div>

        </div>

        <!-- RIGHT SIDE: MAP -->
        <div class="rink-right" data-aos="fade-left" data-aos-duration="900">
          <div class="map-wrapper">
            <transition name="map-fade" mode="out-in">
              <iframe
                :key="activeRink"
                :src="rinks[activeRink].mapSrc"
                width="100%" height="100%"
                style="border:0;"
                allowfullscreen loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </transition>
            <div class="map-top-bar">
              <div class="map-top-dots">
                <span v-for="(r, i) in rinks" :key="i" class="map-dot" :class="{ active: activeRink === i }" @click="selectRink(i)"></span>
              </div>
            </div>
            <div class="map-label">📍 {{ rinks[activeRink].name }}</div>
          </div>
        </div>

      </div>
    </div>

    <!-- ═══════════════ MOBILE ═══════════════ -->
    <div class="mobile-only">
      <div class="rink-mobile-container">

        <div class="mobile-eyebrow" data-aos="fade-down" data-aos-duration="500">
          <span class="eyebrow-line"></span>
          <span class="eyebrow-text">Home Ice</span>
          <span class="eyebrow-line"></span>
        </div>

        <span class="section-label" data-aos="fade-right" data-aos-duration="500">Locations</span>
        <h2 class="headerStyle" data-aos="fade-up" data-aos-duration="600">Our Rinks</h2>
        <p class="subtext" data-aos="fade-up" data-aos-duration="500">
          Our home ice is at the following arenas across New Jersey:
        </p>

        <div class="rink-cards" data-aos="fade-up" data-aos-duration="600">
          <div
            class="rink-card"
            v-for="(rink, i) in rinks"
            :key="i"
            :class="{ active: activeRink === i }"
            @click="selectRink(i)"
          >
            <div class="rink-number" :class="{ 'rink-number-active': activeRink === i }">{{ i + 1 }}</div>
            <div class="rink-card-body">
              <div class="rink-name">{{ rink.name }}</div>
              <div class="rink-address">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right:4px;flex-shrink:0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                {{ rink.address }}
              </div>
            </div>
            <svg class="rink-card-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <div class="mobile-map-wrapper" data-aos="zoom-in" data-aos-duration="700">
          <transition name="map-fade" mode="out-in">
            <iframe
              :key="activeRink"
              :src="rinks[activeRink].mapSrc"
              width="100%" height="100%"
              style="border:0;"
              allowfullscreen loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </transition>
          <div class="map-label">📍 {{ rinks[activeRink].name }}</div>
        </div>

      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: "RinkInfo",
  data() {
    return {
      activeRink: 0,
      rinks: [
        {
          name: "Codey Arena",
          address: "560 Northfield Ave, West Orange, NJ 07052",
          mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.79602260654!2d-74.28394652345585!3d40.76651087138542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3ab8e16b3b2a5%3A0x17a324e17dd04525!2s560%20Northfield%20Ave%2C%20West%20Orange%2C%20NJ%2007052!5e0!3m2!1sen!2sus!4v1777404650399!5m2!1sen!2sus"
        },
        {
          name: "Mennen Sports Arena",
          address: "161 E Hanover Ave, Morristown, NJ 07960",
          mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.5!2d-74.4800!3d40.8000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c30a1b2c3d4e5f%3A0x1234567890abcdef!2s161%20E%20Hanover%20Ave%2C%20Morristown%2C%20NJ%2007960!5e0!3m2!1sen!2sus!4v1!5m2!1sen!2sus"
        },
        {
          name: "Bridgewater Sports Arena",
          address: "1425 Frontier Rd, Bridgewater, NJ 08807",
          mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3030.0!2d-74.6000!3d40.5900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3e1234567890a%3A0xabcdef1234567890!2s1425%20Frontier%20Rd%2C%20Bridgewater%2C%20NJ%2008807!5e0!3m2!1sen!2sus!4v1!5m2!1sen!2sus"
        }
      ]
    };
  },
  methods: { selectRink(i) { this.activeRink = i; } }
};
</script>

<style scoped>
.desktop-only { display: block; }
.mobile-only  { display: none;  }
@media (max-width: 768px) {
  .desktop-only { display: none;  }
  .mobile-only  { display: block; }
}

/* ═══════════════════════════
   DESKTOP
═══════════════════════════ */
.rinkContainer {
  width: 100%;
  background: #ffffff;
  border-top: 1px solid #e8f5e0;
  border-bottom: 1px solid #e8f5e0;
  padding: 56px 72px;
  display: flex;
  gap: 56px;
  align-items: stretch;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}

/* Green glow */
.rinkContainer::before {
  content: '';
  position: absolute;
  top: -80px; right: -80px;
  width: 300px; height: 300px;
  background: radial-gradient(circle, rgba(106,180,70,0.06) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

/* EYEBROW */
.eyebrow-row, .mobile-eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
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

/* LEFT */
.rink-left {
  width: 40%;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
}

.section-label {
  display: inline-block;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #6ab446;
  margin-bottom: 8px;
}

.headerStyle {
  font-family: "Inter", sans-serif;
  font-weight: 800;
  font-size: 36px;
  color: #1a1a1a;
  margin: 0 0 10px;
}

.subtext {
  font-family: "Inter", sans-serif;
  font-size: 15px;
  color: #888888;
  line-height: 1.65;
  margin-bottom: 24px;
}

/* RINK CARDS */
.rink-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.rink-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1.5px solid #e8f5e0;
  background: #f3fae8;
  cursor: pointer;
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;
}

.rink-card::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 3px;
  background: #6ab446;
  border-radius: 3px 0 0 3px;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.rink-card:hover {
  border-color: #6ab446;
  box-shadow: 0 4px 16px rgba(106,180,70,0.15);
  transform: translateX(4px);
  background: #ffffff;
}

.rink-card.active {
  border-color: #6ab446;
  background: #ffffff;
  box-shadow: 0 6px 20px rgba(106,180,70,0.15);
}

.rink-card.active::before { opacity: 1; }

.rink-number {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: #1B5E20;
  color: #ffffff;
  font-family: "Inter", sans-serif;
  font-weight: 700;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.2s ease, transform 0.2s ease;
}

.rink-number-active { background: #6ab446 !important; }
.rink-card:hover .rink-number { transform: scale(1.08); }

.rink-card-body { flex: 1; min-width: 0; }

.rink-name {
  font-family: "Inter", sans-serif;
  font-weight: 700;
  font-size: 15px;
  color: #1a1a1a;
  margin-bottom: 4px;
}

.rink-address {
  font-family: "Inter", sans-serif;
  font-size: 12px;
  color: #888888;
  line-height: 1.45;
  display: flex;
  align-items: flex-start;
}

.rink-card-arrow {
  color: #c8e6a0;
  flex-shrink: 0;
  transition: color 0.2s ease, transform 0.2s ease;
}

.rink-card.active .rink-card-arrow,
.rink-card:hover .rink-card-arrow { color: #6ab446; transform: translateX(3px); }

/* INFO PILLS */
.info-pills { display: flex; gap: 10px; flex-wrap: wrap; }

.info-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f3fae8;
  border: 1px solid #c8e6a0;
  border-radius: 100px;
  padding: 6px 14px;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #1B5E20;
}

/* RIGHT MAP */
.rink-right { flex: 1; min-width: 0; position: relative; z-index: 1; }

.map-wrapper {
  position: relative;
  width: 100%; height: 100%;
  min-height: 440px;
  border-radius: 16px;
  overflow: hidden;
  border: 2px solid #c8e6a0;
  box-shadow: 0 12px 40px rgba(42,51,60,0.1);
}

.map-wrapper iframe { width: 100%; height: 100%; display: block; }

.map-top-bar {
  position: absolute;
  top: 0; left: 0; right: 0;
  padding: 12px 16px;
  background: linear-gradient(to bottom, rgba(27,94,32,0.5), transparent);
  display: flex;
  justify-content: flex-end;
  pointer-events: none;
  z-index: 10;
}

.map-top-dots { display: flex; gap: 6px; pointer-events: all; }

.map-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.45);
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
}

.map-dot.active { background: #6ab446; transform: scale(1.3); }

.map-label {
  position: absolute;
  bottom: 14px; left: 14px;
  background: #1B5E20;
  color: #ffffff;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  pointer-events: none;
  z-index: 10;
}

.map-fade-enter-active, .map-fade-leave-active { transition: opacity 0.35s ease; }
.map-fade-enter, .map-fade-leave-to { opacity: 0; }

/* ═══════════════════════════
   MOBILE
═══════════════════════════ */
.rink-mobile-container {
  background: #ffffff;
  border-top: 1px solid #e8f5e0;
  border-bottom: 1px solid #e8f5e0;
  padding: 28px 18px;
}

.mobile-map-wrapper {
  position: relative;
  width: 100%; height: 260px;
  border-radius: 14px;
  overflow: hidden;
  border: 2px solid #c8e6a0;
  box-shadow: 0 6px 20px rgba(42,51,60,0.08);
  margin-top: 20px;
}

.mobile-map-wrapper iframe { width: 100%; height: 100%; display: block; }
</style>
