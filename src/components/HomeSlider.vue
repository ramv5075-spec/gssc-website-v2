<template>
  <div class="slider">

    <!-- SLIDES -->
    <div class="slider-track-wrapper">
      <transition-group name="slide-fade" tag="div" class="slider-track">
        <div
          class="slide"
          v-for="(img, i) in images"
          v-if="i === currentIndex"
          :key="img"
        >
          <img :src="img" class="slide-img" />
          <div class="overlay-bottom"></div>
          <div class="overlay-left"></div>
          <div class="slide-counter">
            <span class="counter-current">{{ String(currentIndex + 1).padStart(2, '0') }}</span>
            <span class="counter-sep"></span>
            <span class="counter-total">{{ String(images.length).padStart(2, '0') }}</span>
          </div>
        </div>
      </transition-group>

      <!-- No arrows — auto slide only -->
    </div>

    <!-- DOTS -->
    <div class="dots">
      <span
        v-for="(img, i) in images"
        :key="'dot-' + img"
        :class="['dot', { active: i === currentIndex }]"
        @click="goTo(i)"
      ></span>
    </div>

    <!-- PROGRESS BAR -->
    <div class="progress-bar">
      <div class="progress-fill" :style="{ width: progressWidth + '%' }"></div>
    </div>

  </div>
</template>

<script>
import img1 from "../assets/images/image1.jpg";
import img2 from "../assets/images/image2.jpg";
import img3 from "../assets/images/image3.jpg";
import img4 from "../assets/images/image4.jpg";
import img5 from "../assets/images/image5.jpg";

const INTERVAL = 4000;

export default {
  name: "ImageSlider",
  data() {
    return {
      images: [img1, img2, img3, img4, img5],
      currentIndex: 0,
      timer: null,
      progressWidth: 0,
      progressTimer: null,
    };
  },
  mounted() {
    this.startTimer();
  },
  beforeDestroy() {
    this.clearTimers();
  },
  methods: {
    startTimer() {
      this.progressWidth = 0;
      this.clearTimers();
      const step = (40 / INTERVAL) * 100;
      this.progressTimer = setInterval(() => {
        this.progressWidth = Math.min(this.progressWidth + step, 100);
      }, 40);
      this.timer = setTimeout(() => { this.next(); }, INTERVAL);
    },
    clearTimers() {
      clearTimeout(this.timer);
      clearInterval(this.progressTimer);
    },
    next() {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.startTimer();
    },
    prev() {
      this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
      this.startTimer();
    },
    goTo(i) {
      this.currentIndex = i;
      this.startTimer();
    }
  }
};
</script>

<style scoped>
/* ─── WRAPPER — no border radius, no padding, full width ─── */
.slider {
  position: relative;
  width: 100%;
  box-sizing: border-box;
}

.slider-track-wrapper {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.slider-track {
  position: relative;
  width: 100%;
  height: 620px;
  overflow: hidden;
}

.slide {
  position: absolute;
  inset: 0;
}

.slide-img {
  width: 100%;
  height: 620px;
  object-fit: cover;
  animation: kenBurns 4.5s ease forwards;
}

@keyframes kenBurns {
  from { transform: scale(1.06); }
  to   { transform: scale(1); }
}

/* OVERLAYS */
.overlay-bottom {
  position: absolute;
  bottom: 0; left: 0;
  width: 100%; height: 55%;
  background: linear-gradient(to top, rgba(10,18,24,0.8) 0%, transparent 100%);
  pointer-events: none;
}

.overlay-left {
  position: absolute;
  top: 0; left: 0;
  width: 55%; height: 100%;
  background: linear-gradient(to right, rgba(10,18,24,0.6) 0%, transparent 100%);
  pointer-events: none;
}

/* SLIDE COUNTER */
.slide-counter {
  position: absolute;
  bottom: 28px; right: 28px;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 10;
}

.counter-current {
  font-family: 'Georgia', serif;
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
  line-height: 1;
}

.counter-sep {
  width: 32px; height: 1.5px;
  background: rgba(255,255,255,0.5);
  display: block;
}

.counter-total {
  font-family: 'Georgia', serif;
  font-size: 16px;
  color: rgba(255,255,255,0.55);
  line-height: 1;
}

/* DOTS */
.dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;
}

.dot {
  width: 28px; height: 6px;
  background: #d9d9d9;
  border-radius: 50px;
  transition: all 0.35s ease;
  cursor: pointer;
}

.dot:hover { background: #aaaaaa; }

.dot.active {
  width: 48px;
  background: #6ab446;
}

/* PROGRESS BAR */
.progress-bar {
  width: calc(100% - 80px);
  margin: 10px auto 0;
  height: 3px;
  background: #e5e5e5;
  border-radius: 10px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #6ab446;
  border-radius: 10px;
  transition: width 0.04s linear;
}

/* SLIDE TRANSITION */
.slide-fade-enter-active { transition: opacity 0.9s ease, transform 0.9s ease; }
.slide-fade-leave-active { transition: opacity 0.6s ease; }
.slide-fade-enter-from   { opacity: 0; transform: scale(1.03); }
.slide-fade-leave-to     { opacity: 0; }

/* MOBILE */
@media (max-width: 768px) {
  .slider-track { height: 420px; }
  .slide-img    { height: 420px; }

  .slide-counter { bottom: 14px; right: 14px; }
  .counter-current { font-size: 20px; }
  .counter-total   { font-size: 13px; }
  .counter-sep     { width: 22px; }

  .dot { width: 20px; height: 5px; }
  .dot.active { width: 32px; }
  .progress-bar { width: 100%; }
}
</style>
