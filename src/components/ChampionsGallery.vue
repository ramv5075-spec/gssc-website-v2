<template>
  <div class="champion-gallery-container">

    <!-- HEADER -->
    <div class="gallery-header" data-aos="fade-down" data-aos-duration="600">
      <div class="eyebrow-row">
        <span class="eyebrow-line"></span>
        <span class="eyebrow-text">Photo Gallery</span>
        <span class="eyebrow-line"></span>
      </div>
      <h2 class="gallery-title">GSS in <span class="title-accent">Action</span></h2>
      <p class="gallery-sub">A glimpse into our community on and off the ice</p>
    </div>

    <!-- CLEAN 4-COLUMN GRID -->
    <div class="champion-grid">
      <div
        v-for="(item, index) in visibleChampions"
        :key="index"
        class="champion-card"
        @click="openLightbox(index)"
        data-aos="fade-up"
        data-aos-duration="600"
        :data-aos-delay="(index % 4) * 60"
      >
        <div class="img-wrapper">
          <img :src="item.img" class="champion-img" />
          <div class="card-overlay">
            <div class="overlay-zoom">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                <path d="M11 8v6M8 11h6"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SHOW MORE -->
    <div class="btn-row" v-if="visibleCount < champions.length" data-aos="fade-up" data-aos-duration="500">
      <button class="view-all-btn" @click="loadMore">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
        Show More Photos
      </button>
    </div>

    <div class="gallery-counter">
      Showing {{ Math.min(visibleCount, champions.length) }} of {{ champions.length }} photos
    </div>

    <!-- LIGHTBOX -->
    <transition name="lb-fade">
      <div v-if="lightboxOpen" class="lightbox" @click.self="closeLightbox">

        <button class="lb-close" @click="closeLightbox">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>

        <button class="lb-arrow lb-prev" @click="lbPrev">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        <div class="lb-image-wrapper">
          <transition name="lb-img-fade" mode="out-in">
            <img :key="lbIndex" :src="champions[lbIndex].img" class="lb-image" />
          </transition>
          <div class="lb-counter">{{ lbIndex + 1 }} / {{ champions.length }}</div>
        </div>

        <button class="lb-arrow lb-next" @click="lbNext">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>

      </div>
    </transition>

  </div>
</template>

<script>
import Img1 from "../assets/images/image1.jpg";
import Img2 from "../assets/images/image2.jpg";
import Img3 from "../assets/images/image3.jpg";
import Img4 from "../assets/images/image4.jpg";
import Img5 from "../assets/images/image5.jpg";
import Img6 from "../assets/images/image6.jpg";
import Img7 from "../assets/images/image7.jpg";
import Img8 from "../assets/images/image8.jpg";
import Img9 from "../assets/images/image9.jpg";
import Img10 from "../assets/images/image10.jpg";
import Img11 from "../assets/images/image11.jpg";
import Img12 from "../assets/images/image12.jpg";
import Img13 from "../assets/images/image13.jpg";
import Img14 from "../assets/images/image14.jpg";
import Img15 from "../assets/images/image15.jpg";
import Img16 from "../assets/images/image16.jpg";
import Img17 from "../assets/images/image17.jpg";
import Img18 from "../assets/images/image18.jpg";
import Img19 from "../assets/images/image19.jpg";
import Img20 from "../assets/images/image20.jpg";
import Img21 from "../assets/images/image21.jpg";
import Img22 from "../assets/images/image22.jpg";
import Img23 from "../assets/images/image23.jpg";
import Img24 from "../assets/images/image24.jpg";
import Img25 from "../assets/images/image25.jpg";
import Img26 from "../assets/images/image26.jpg";
import Img27 from "../assets/images/image27.jpg";
import Img28 from "../assets/images/image28.jpg";
import Img29 from "../assets/images/image29.jpg";
import Img30 from "../assets/images/image30.jpg";
import Img31 from "../assets/images/image31.jpg";
import Img32 from "../assets/images/image32.jpg";
import Img33 from "../assets/images/image33.jpg";
import Img34 from "../assets/images/image34.jpg";
import Img35 from "../assets/images/image35.jpg";
import Img36 from "../assets/images/image36.jpg";
import Img37 from "../assets/images/image37.jpg";
import Img38 from "../assets/images/image38.jpg";
import Img39 from "../assets/images/image39.jpg";
import Img40 from "../assets/images/image40.jpg";
import Img41 from "../assets/images/image41.jpg";
import Img42 from "../assets/images/image42.jpg";
import Img43 from "../assets/images/image43.jpg";
import Img44 from "../assets/images/image44.jpg";
import Img45 from "../assets/images/image45.jpg";
import Img46 from "../assets/images/image46.jpg";
import Img47 from "../assets/images/image47.jpg";
import Img48 from "../assets/images/image48.jpg";
import Img49 from "../assets/images/image49.jpg";
import Img50 from "../assets/images/image50.jpg";
import Img51 from "../assets/images/image51.jpg";
import Img52 from "../assets/images/image52.jpg";
import Img53 from "../assets/images/image53.jpg";
import Img54 from "../assets/images/image54.jpg";
import Img55 from "../assets/images/image55.jpg";
import Img56 from "../assets/images/image56.jpg";
import Img57 from "../assets/images/image57.jpg";
import Img58 from "../assets/images/image58.jpg";
import Img59 from "../assets/images/image59.jpg";
import Img60 from "../assets/images/image60.jpg";
import Img61 from "../assets/images/image61.jpg";
import Img62 from "../assets/images/image62.jpg";
import Img63 from "../assets/images/image63.jpg";
import Img64 from "../assets/images/image64.jpg";
import Img65 from "../assets/images/image65.jpg";

export default {
  name: "ChampionsGallery",
  data() {
    return {
      visibleCount: window.innerWidth <= 768 ? 2 : 4,
      loadMoreCount: window.innerWidth <= 768 ? 2 : 4,
      lightboxOpen: false,
      lbIndex: 0,
      champions: [
        Img1,Img2,Img3,Img4,Img5,Img6,Img7,Img8,Img9,Img10,
        Img11,Img12,Img13,Img14,Img15,Img16,Img17,Img18,Img19,Img20,
        Img21,Img22,Img23,Img24,Img25,Img26,Img27,Img28,Img29,Img30,
        Img31,Img32,Img33,Img34,Img35,Img36,Img37,Img38,Img39,Img40,
        Img41,Img42,Img43,Img44,Img45,Img46,Img47,Img48,Img49,Img50,
        Img51,Img52,Img53,Img54,Img55,Img56,Img57,Img58,Img59,Img60,
        Img61,Img62,Img63,Img64,Img65
      ].map(img => ({ img }))
    };
  },
  computed: {
    visibleChampions() {
      return this.champions.slice(0, this.visibleCount);
    }
  },
  mounted() {
    window.addEventListener('keydown', this.handleKey);
  },
  beforeDestroy() {
    window.removeEventListener('keydown', this.handleKey);
  },
  methods: {
    loadMore() {
      this.visibleCount += this.loadMoreCount;
    },
    openLightbox(index) {
      this.lbIndex = index;
      this.lightboxOpen = true;
      document.body.style.overflow = 'hidden';
    },
    closeLightbox() {
      this.lightboxOpen = false;
      document.body.style.overflow = '';
    },
    lbNext() {
      this.lbIndex = (this.lbIndex + 1) % this.champions.length;
    },
    lbPrev() {
      this.lbIndex = (this.lbIndex - 1 + this.champions.length) % this.champions.length;
    },
    handleKey(e) {
      if (!this.lightboxOpen) return;
      if (e.key === 'ArrowRight') this.lbNext();
      if (e.key === 'ArrowLeft') this.lbPrev();
      if (e.key === 'Escape') this.closeLightbox();
    }
  }
};
</script>

<style scoped>
.champion-gallery-container {
  padding: 48px 40px 60px;
  background: #ffffff;
  border-top: 1px solid #e8f5e0;
}

/* HEADER */
.gallery-header { text-align: center; margin-bottom: 40px; }

.eyebrow-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 14px;
}

.eyebrow-line { width: 48px; height: 1px; background: rgba(106,180,70,0.25); }

.eyebrow-text {
  font-family: "Inter", sans-serif;
  font-size: 11px; font-weight: 600;
  letter-spacing: 3px; text-transform: uppercase;
  color: rgba(106,180,70,0.6);
}

.gallery-title {
  font-family: "Inter", sans-serif;
  font-weight: 800; font-size: 36px;
  color: #1a1a1a; margin: 0 0 8px;
}

.title-accent { color: #6ab446; }

.gallery-sub {
  font-family: "Inter", sans-serif;
  font-size: 15px; color: #888888; margin: 0;
}

/* CLEAN 4-COLUMN GRID */
.champion-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.champion-card { cursor: pointer; }

.img-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid #eeeeee;
}

.champion-img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.champion-card:hover .champion-img { transform: scale(1.06); }

.card-overlay {
  position: absolute; inset: 0;
  background: rgba(27,94,32,0.4);
  display: flex; align-items: center; justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.champion-card:hover .card-overlay { opacity: 1; }

.overlay-zoom {
  width: 48px; height: 48px;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(4px);
  border: 1.5px solid rgba(255,255,255,0.5);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  transform: scale(0.8);
  transition: transform 0.3s ease;
}

.champion-card:hover .overlay-zoom { transform: scale(1); }

/* SHOW MORE */
.btn-row {
  display: flex;
  justify-content: center;
  margin-top: 40px;
}

.view-all-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 32px;
  border: 1.5px solid #6ab446;
  background: transparent;
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px; font-weight: 600;
  color: #6ab446; cursor: pointer;
  transition: background 0.25s ease, color 0.25s ease, transform 0.2s ease;
}

.view-all-btn:hover {
  background: #6ab446;
  color: #ffffff;
  transform: translateY(-2px);
}

.gallery-counter {
  text-align: center;
  margin-top: 14px;
  font-family: "Inter", sans-serif;
  font-size: 13px; color: #AAAAAA;
}

/* LIGHTBOX */
.lightbox {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.95);
  z-index: 9999;
  display: flex; align-items: center; justify-content: center;
}

.lb-close {
  position: absolute; top: 20px; right: 20px;
  width: 44px; height: 44px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; z-index: 10;
  transition: background 0.2s ease;
}

.lb-close:hover { background: rgba(255,255,255,0.2); }

.lb-arrow {
  position: absolute;
  top: 50%; transform: translateY(-50%);
  width: 52px; height: 52px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; z-index: 10;
  transition: background 0.2s ease, transform 0.2s ease;
}

.lb-arrow:hover { background: rgba(106,180,70,0.3); transform: translateY(-50%) scale(1.05); }
.lb-prev { left: 24px; }
.lb-next { right: 24px; }

.lb-image-wrapper {
  position: relative;
  max-width: 90vw; max-height: 88vh;
  display: flex; align-items: center; justify-content: center;
}

.lb-image {
  max-width: 90vw; max-height: 84vh;
  object-fit: contain; border-radius: 8px;
  box-shadow: 0 24px 80px rgba(0,0,0,0.5);
}

.lb-counter {
  position: absolute;
  bottom: -36px; left: 50%;
  transform: translateX(-50%);
  font-family: "Inter", sans-serif;
  font-size: 13px; color: rgba(255,255,255,0.5);
  white-space: nowrap;
}

.lb-fade-enter-active, .lb-fade-leave-active { transition: opacity 0.25s ease; }
.lb-fade-enter, .lb-fade-leave-to { opacity: 0; }
.lb-img-fade-enter-active, .lb-img-fade-leave-active { transition: opacity 0.2s ease; }
.lb-img-fade-enter, .lb-img-fade-leave-to { opacity: 0; }

/* RESPONSIVE */
@media (max-width: 1024px) {
  .champion-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 768px) {
  .champion-gallery-container { padding: 32px 16px 48px; }
  .gallery-title { font-size: 26px; }
  .champion-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .champion-img { height: 180px; }
  .lb-prev { left: 10px; }
  .lb-next { right: 10px; }
  .lb-arrow { width: 40px; height: 40px; }
  .view-all-btn { width: 100%; justify-content: center; }
}
</style>