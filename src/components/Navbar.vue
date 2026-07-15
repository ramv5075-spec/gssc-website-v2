<template>
  <nav :class="['navbar', { scrolled: isScrolled }]">

    <!-- ═══════════════ DESKTOP ═══════════════ -->
    <div class="desktop-only">
      <div class="nav-inner">

        <!-- LOGO -->
        <div class="nav-logo" @click="goTo('/')">
          <img :src="Logo" class="logo-img" />
        </div>

        <!-- LINKS -->
        <ul class="nav-menu">
          <li
            v-for="(item, index) in navItems"
            :key="index"
            class="nav-item"
            :class="{ active: isItemActive(item), 'has-dropdown': item.type === 'dropdown' }"
            @click="onNavClick(item)"
          >
            <span class="nav-label">
              {{ item.label }}
              <svg v-if="item.type === 'dropdown'"
                class="caret-icon"
                :class="{ rotated: dropdownOpen }"
                width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>

            <!-- DROPDOWN -->
            <transition name="dropdown-anim">
              <div v-if="item.type === 'dropdown'" v-show="dropdownOpen" class="dropdown" @click.stop>
                <div class="dropdown-header">Programs & Events</div>
                <div
                  v-for="(child, cIndex) in item.children"
                  :key="cIndex"
                  class="dropdown-item"
                  @click="goTo(child.to)"
                >
                  <div class="dropdown-icon">
                    <img :src="child.icon" />
                  </div>
                  <div class="dropdown-text">
                    <div class="dropdown-title">{{ child.label }}</div>
                    <div class="dropdown-desc">{{ child.desc }}</div>
                  </div>
                  <svg class="dropdown-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3L11 8L6 13" stroke="#9CA3AF" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>
            </transition>
          </li>
        </ul>

        <!-- EMAIL CTA -->
        <a href="mailto:info@gardenstatespeedskating.com" class="nav-cta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          <span>Contact Us</span>
        </a>

      </div>
    </div>

    <!-- ═══════════════ MOBILE ═══════════════ -->
    <div class="mobile-only">
      <div class="mobile-nav-inner">
        <div class="nav-logo" @click="goTo('/')">
          <img :src="Logo" class="logo-img" />
        </div>

        <button class="hamburger" @click="menuOpen = !menuOpen" :class="{ open: menuOpen }">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <!-- MOBILE PANEL -->
      <transition name="panel-slide">
        <div v-if="menuOpen" class="mobile-panel">
          <div class="panel-top">
            <img :src="Logo" class="panel-logo" />
            <button class="panel-close" @click="menuOpen = false">✕</button>
          </div>

          <ul class="panel-menu">
            <li v-for="(item, index) in navItems" :key="index" class="panel-item">
              <div
                v-if="item.type !== 'dropdown'"
                class="panel-link"
                :class="{ active: isItemActive(item) }"
                @click="goTo(item.to); menuOpen = false"
              >
                <span>{{ item.label }}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </div>

              <div v-else>
                <div class="panel-link" @click="mobileDropdownOpen = !mobileDropdownOpen">
                  <span>{{ item.label }}</span>
                  <svg :class="['panel-caret', { rotated: mobileDropdownOpen }]" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                </div>
                <transition name="submenu-slide">
                  <div v-show="mobileDropdownOpen" class="panel-submenu">
                    <div
                      v-for="(child, cIndex) in item.children"
                      :key="cIndex"
                      class="panel-sublink"
                      @click="goTo(child.to); menuOpen = false; mobileDropdownOpen = false"
                    >
                      <div class="sublink-icon">
                        <img :src="child.icon" />
                      </div>
                      <div>
                        <div class="sublink-title">{{ child.label }}</div>
                        <div class="sublink-desc">{{ child.desc }}</div>
                      </div>
                    </div>
                  </div>
                </transition>
              </div>
            </li>
          </ul>

          <a href="mailto:info@gardenstatespeedskating.com" class="panel-email">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            info@gardenstatespeedskating.com
          </a>
        </div>
      </transition>

      <transition name="fade">
        <div v-if="menuOpen" class="backdrop" @click="menuOpen = false"></div>
      </transition>
    </div>

  </nav>
</template>

<script>
import Logo from "../assets/images/logo.jpeg";
import MailIcon from "../assets/MailIcon.svg";
import MenuIcon from "../assets/MenuIcon.svg";
import CampIcon from "../assets/camp.png";
import CompetitionIcon from "../assets/competition.png";

export default {
  name: "Navbar",
  data() {
    return {
      Logo, MailIcon, MenuIcon,
      menuOpen: false,
      dropdownOpen: false,
      mobileDropdownOpen: false,
      isScrolled: false,
      navItems: [
        { label: "HOME", to: "/", type: "link" },
        { label: "JOIN US", to: "/memberships", type: "link" },
        {
          label: "PROGRESS & EVENTS",
          type: "dropdown",
          children: [
            { label: "Camps", to: "/camps", desc: "Seasonal camps and special programs", icon: CampIcon },
            { label: "Competitions", to: "/competitions", desc: "Opportunities to perform and compete", icon: CompetitionIcon }
          ]
        },
        { label: "CALENDAR", to: "/schedule", type: "link" },
        { label: "FAQ", to: "/faq", type: "link" },
      ],
    };
  },

  mounted() {
    document.addEventListener("click", this.handleOutsideClick);
    window.addEventListener("scroll", this.handleScroll);
  },

  beforeDestroy() {
    document.removeEventListener("click", this.handleOutsideClick);
    window.removeEventListener("scroll", this.handleScroll);
  },

  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 20;
    },
    handleOutsideClick(e) {
      if (!this.$el.contains(e.target)) {
        this.dropdownOpen = false;
      }
    },
    isItemActive(item) {
      if (this.dropdownOpen && item.type === "dropdown") return true;
      if (item.type === "dropdown") return item.children.some(c => c.to === this.$route.path);
      return item.to === this.$route.path;
    },
    onNavClick(item) {
      if (item.type === "dropdown") {
        this.dropdownOpen = !this.dropdownOpen;
        return;
      }
      this.dropdownOpen = false;
      this.goTo(item.to);
    },
    goTo(target) {
      if (!target) return;
      this.dropdownOpen = false;
      this.menuOpen = false;
      if (this.$route.path !== target) {
        this.$router.push(target);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
  },
};
</script>

<style scoped>
/* ─── GREEN COLOR VARIABLES ─── */
/* Primary Dark Green:   #4a7d30  */
/* Secondary Green:      #6ab446  */
/* Accent Light Green:   #6ab446  */

.navbar {
  position: fixed;
  top: 0; left: 0;
  margin: 0; padding: 0;
  width: 100%;
  z-index: 1000;
  transition: all 0.3s ease;
}

/* Before scroll — dark green with blur */
.navbar:not(.scrolled) .nav-inner,
.navbar:not(.scrolled) .mobile-nav-inner {
  background: rgba(27, 94, 32, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

/* After scroll — solid dark green */
.navbar.scrolled .nav-inner,
.navbar.scrolled .mobile-nav-inner {
  background: #4a7d30;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 4px 24px rgba(0,0,0,0.2);
}

.desktop-only { display: block; }
.mobile-only  { display: none;  }
@media (max-width: 768px) {
  .desktop-only { display: none;  }
  .mobile-only  { display: block; }
}

/* ─── DESKTOP ─── */
.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 36px;
  height: 72px;
  transition: all 0.3s ease;
}

.nav-logo { cursor: pointer; display: flex; align-items: center; }
.logo-img  { width: 80px; height: 50px; object-fit: contain; }

.nav-menu {
  display: flex;
  gap: 48px;
  list-style: none;
  padding: 0; margin: 0;
}

.nav-item {
  position: relative;
  cursor: pointer;
  user-select: none;
}

.nav-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 1.2px;
  color: rgba(255,255,255,0.8);
  padding: 6px 0;
  transition: color 0.2s ease;
}

.nav-item:hover .nav-label,
.nav-item.active .nav-label { color: #ffffff; }

.nav-item::after {
  content: "";
  position: absolute;
  bottom: -4px; left: 0;
  width: 0; height: 2px;
  background: #b8e090;
  border-radius: 2px;
  transition: width 0.3s ease;
}

.nav-item:hover::after,
.nav-item.active::after { width: 100%; }

.caret-icon {
  transition: transform 0.25s ease;
  color: rgba(255,255,255,0.6);
}
.caret-icon.rotated { transform: rotate(180deg); }

/* DROPDOWN */
.dropdown {
  position: absolute;
  top: calc(100% + 20px);
  left: 50%;
  transform: translateX(-50%);
  width: 380px;
  background: #ffffff;
  border-radius: 16px;
  padding: 8px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.15);
  border: 1px solid rgba(0,0,0,0.06);
  z-index: 2000;
}

.dropdown-header {
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #9CA3AF;
  padding: 10px 16px 6px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.15s ease;
}

.dropdown-item:hover { background: #f3fae8; }

.dropdown-icon {
  width: 44px; height: 44px;
  background: #f3fae8;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.dropdown-icon img { width: 24px; height: 24px; object-fit: contain; }
.dropdown-text { flex: 1; }

.dropdown-title {
  font-family: "Inter", sans-serif;
  font-size: 15px;
  font-weight: 600;
  color: #4a7d30;
  margin-bottom: 2px;
}

.dropdown-desc {
  font-family: "Inter", sans-serif;
  font-size: 12px;
  color: #9CA3AF;
}

.dropdown-arrow { flex-shrink: 0; }

.dropdown-anim-enter-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.dropdown-anim-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
.dropdown-anim-enter-from   { opacity: 0; transform: translateX(-50%) translateY(-8px); }
.dropdown-anim-leave-to     { opacity: 0; transform: translateX(-50%) translateY(-4px); }

/* CTA BUTTON — green */
.nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 18px;
  background: #6ab446;
  color: #ffffff;
  border-radius: 8px;
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
  white-space: nowrap;
}

.nav-cta:hover {
  background: #4a7d30;
  transform: translateY(-1px);
}

/* ─── MOBILE ─── */
.mobile-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 72px;
  transition: all 0.3s ease;
}

.hamburger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 40px; height: 40px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 8px;
  cursor: pointer;
  padding: 0;
}

.hamburger span {
  display: block;
  width: 18px; height: 2px;
  background: #ffffff;
  border-radius: 2px;
  transition: all 0.3s ease;
  transform-origin: center;
}

.hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* MOBILE PANEL — dark green */
.mobile-panel {
  position: fixed;
  top: 0; right: 0;
  width: 300px; height: 100%;
  background: #4a7d30;
  z-index: 300;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.panel-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.panel-logo { width: 70px; height: 44px; object-fit: contain; }

.panel-close {
  color: rgba(255,255,255,0.7);
  font-size: 20px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 6px;
  width: 32px; height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.panel-menu {
  list-style: none;
  padding: 16px 0;
  margin: 0;
  flex: 1;
}

.panel-item { padding: 0 16px 4px; }

.panel-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-family: "Inter", sans-serif;
  font-size: 15px;
  font-weight: 500;
  color: rgba(255,255,255,0.8);
  transition: background 0.2s ease, color 0.2s ease;
}

.panel-link:hover { background: rgba(255,255,255,0.08); color: #ffffff; }
.panel-link.active { color: #b8e090; }

.panel-caret {
  color: rgba(255,255,255,0.4);
  transition: transform 0.25s ease;
}
.panel-caret.rotated { transform: rotate(180deg); }

.panel-submenu { padding: 4px 8px 8px; }

.panel-sublink {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s ease;
}

.panel-sublink:hover { background: rgba(255,255,255,0.06); }

.sublink-icon {
  width: 36px; height: 36px;
  background: rgba(255,255,255,0.1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sublink-icon img { width: 20px; height: 20px; object-fit: contain; }

.sublink-title {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 2px;
}

.sublink-desc {
  font-family: "Inter", sans-serif;
  font-size: 11px;
  color: rgba(255,255,255,0.45);
}

.panel-email {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 16px 24px;
  padding: 14px 16px;
  background: rgba(165,214,167,0.15);
  border: 1px solid rgba(165,214,167,0.3);
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  color: #b8e090;
  text-decoration: none;
  font-weight: 500;
}

/* TRANSITIONS */
.panel-slide-enter-active { transition: transform 0.3s cubic-bezier(0.4,0,0.2,1); }
.panel-slide-leave-active  { transition: transform 0.25s cubic-bezier(0.4,0,0.2,1); }
.panel-slide-enter-from    { transform: translateX(100%); }
.panel-slide-leave-to      { transform: translateX(100%); }

.submenu-slide-enter-active { transition: opacity 0.2s ease, max-height 0.3s ease; max-height: 300px; }
.submenu-slide-leave-active { transition: opacity 0.15s ease, max-height 0.2s ease; }
.submenu-slide-enter-from   { opacity: 0; max-height: 0; }
.submenu-slide-leave-to     { opacity: 0; max-height: 0; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 200;
  backdrop-filter: blur(2px);
}
</style>