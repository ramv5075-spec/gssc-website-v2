<template>
  <div class="contact-wrapper">

    <!-- EYEBROW -->
    <div class="eyebrow-row" data-aos="fade-down" data-aos-duration="600">
      <span class="eyebrow-line"></span>
      <span class="eyebrow-text">Get In Touch</span>
      <span class="eyebrow-line"></span>
    </div>

    <div class="contact-container">

      <!-- LEFT -->
      <div class="contact-left">

        <div class="phone-wrapper">
          <div class="phone-ring"></div>
          <img src="../assets/Telephone.svg" class="contact-image" />
        </div>

        <h2 class="contact-title">Get in Touch<br /><span class="title-accent">with Us</span></h2>

        <p class="contact-subtext">
          Have questions about membership, lessons, or upcoming events?
          We'd love to hear from you!
        </p>

        <div class="contact-info-cards">
          <div class="info-card">
            <span class="info-icon">📧</span>
            <div>
              <div class="info-label">Email Us</div>
              <a href="mailto:info@gardenstatespeedskating.com" class="info-value">info@gardenstatespeedskating.com</a>
            </div>
          </div>
          <div class="info-card">
            <span class="info-icon">📍</span>
            <div>
              <div class="info-label">Location</div>
              <div class="info-value">New Jersey, USA</div>
            </div>
          </div>
        </div>

      </div>

      <!-- RIGHT FORM -->
      <div class="contact-form-card">

        <div class="form-header-row">
          <h3 class="form-header">Send a Message</h3>
          <span class="form-header-tag">We reply within 24hrs</span>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>First Name</label>
            <input v-model="form.firstName" type="text" placeholder="Enter your first name" />
          </div>
          <div class="form-group">
            <label>Last Name</label>
            <input v-model="form.lastName" type="text" placeholder="Enter your last name" />
          </div>
        </div>

        <div class="form-group">
          <label>Email ID</label>
          <input v-model="form.email" type="email" placeholder="Enter your email ID" />
        </div>

        <div class="form-group">
          <label>Message</label>
          <textarea v-model="form.message" rows="5" placeholder="Enter your message...."></textarea>
        </div>

        <p v-if="statusMsg" :class="['status-msg', statusType]">{{ statusMsg }}</p>

        <button class="submit-btn" @click="submitForm" :disabled="loading">
          <span v-if="!loading">
            Send Message
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </span>
          <span v-else>Sending...</span>
        </button>

      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ContactUs",
  data() {
    return {
      form: { firstName: '', lastName: '', email: '', message: '' },
      statusMsg: '',
      statusType: '',
      loading: false
    }
  },
  methods: {
    async submitForm() {
      if (!this.form.firstName || !this.form.email || !this.form.message) {
        this.statusMsg = 'Please fill in all required fields.'
        this.statusType = 'error'
        return
      }
      this.loading = true
      this.statusMsg = ''
      try {
        const res = await fetch('https://formspree.io/f/mjgjnyqv', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: `${this.form.firstName} ${this.form.lastName}`,
            email: this.form.email,
            message: this.form.message
          })
        })
        if (res.ok) {
          this.statusMsg = '✅ Message sent successfully!'
          this.statusType = 'success'
          this.form = { firstName: '', lastName: '', email: '', message: '' }
        } else {
          this.statusMsg = '❌ Failed to send. Please try again.'
          this.statusType = 'error'
        }
      } catch {
        this.statusMsg = '❌ Something went wrong. Please try again.'
        this.statusType = 'error'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
/* ═══════════════════════════
   WRAPPER
═══════════════════════════ */
.contact-wrapper {
  padding: 0 40px 60px;
  box-sizing: border-box;
  background: #ffffff;
  border-top: 1px solid #e8f5e0;
}

/* EYEBROW */
.eyebrow-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 40px;
  padding-top: 48px;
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

/* LAYOUT */
.contact-container {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  gap: 56px;
  box-sizing: border-box;
}

/* LEFT */
.contact-left {
  width: 38%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* PHONE WRAPPER */
.phone-wrapper {
  position: relative;
  width: 140px; height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.phone-ring {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  border: 2px solid rgba(106,180,70,0.25);
  animation: ring-pulse 2.5s ease-in-out infinite;
}

@keyframes ring-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%       { transform: scale(1.07); opacity: 0.35; }
}

.contact-image {
  width: 120px;
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 4px 12px rgba(106,180,70,0.2));
}

/* TITLE */
.contact-title {
  font-family: "Inter", sans-serif;
  font-weight: 800;
  font-size: 38px;
  color: #1a1a1a;
  margin: 0;
  line-height: 1.15;
}

.title-accent { color: #6ab446; display: block; }

.contact-subtext {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  color: #555555;
  line-height: 1.7;
  margin: 0;
}

/* CONTACT INFO CARDS */
.contact-info-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f3fae8;
  border: 1px solid #c8e6a0;
  border-radius: 12px;
  padding: 14px 16px;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.info-card:hover {
  box-shadow: 0 4px 16px rgba(106,180,70,0.12);
  transform: translateY(-2px);
}

.info-icon { font-size: 20px; flex-shrink: 0; }

.info-label {
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #6ab446;
  margin-bottom: 3px;
}

.info-value {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: #1a1a1a;
  text-decoration: none;
  word-break: break-all;
}

a.info-value:hover { color: #6ab446; }

/* RIGHT FORM CARD */
.contact-form-card {
  flex: 1;
  background: #f3fae8;
  border-radius: 20px;
  padding: 40px;
  border: 1px solid #c8e6a0;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}

/* Green shimmer top */
.contact-form-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 4px;
  background: linear-gradient(90deg, #6ab446, #1B5E20, #6ab446);
  background-size: 200% 100%;
  animation: shimmer 3s ease infinite;
}

@keyframes shimmer {
  0%   { background-position: 0% 0%; }
  100% { background-position: 200% 0%; }
}

.contact-form-card::after {
  content: '';
  position: absolute;
  bottom: -60px; right: -60px;
  width: 220px; height: 220px;
  background: radial-gradient(circle, rgba(106,180,70,0.08) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

/* FORM HEADER */
.form-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}

.form-header {
  font-family: "Inter", sans-serif;
  font-weight: 700;
  font-size: 20px;
  color: #1a1a1a;
  margin: 0;
}

.form-header-tag {
  font-family: "Inter", sans-serif;
  font-size: 11px;
  font-weight: 600;
  color: #6ab446;
  background: rgba(255,255,255,0.8);
  border: 1px solid #c8e6a0;
  padding: 4px 10px;
  border-radius: 20px;
}

/* FORM */
.form-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
}

.form-group {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: 18px;
}

label {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 6px;
}

input, textarea {
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1.5px solid #c8e6a0;
  font-size: 14px;
  font-family: "Inter", sans-serif;
  outline: none;
  background: rgba(255,255,255,0.85);
  box-sizing: border-box;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus, textarea:focus {
  border-color: #6ab446;
  box-shadow: 0 0 0 3px rgba(106,180,70,0.15);
  background: #ffffff;
}

textarea { resize: none; }

/* STATUS */
.status-msg {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  margin-bottom: 14px;
  padding: 12px 16px;
  border-radius: 10px;
  font-weight: 500;
}

.status-msg.success { background: #e6f4ea; color: #2e7d32; border: 1px solid #c8e6c9; }
.status-msg.error   { background: #fdecea; color: #c62828; border: 1px solid #ffcdd2; }

/* SUBMIT BUTTON */
.submit-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #6ab446;
  color: #fff;
  padding: 13px 28px;
  border: none;
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 6px;
  transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.submit-btn:hover {
  background: #1B5E20;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(106,180,70,0.35);
}

.submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

/* MOBILE */
@media (max-width: 768px) {
  .contact-wrapper { padding: 0 16px 48px; }
  .eyebrow-row { padding-top: 32px; margin-bottom: 28px; }

  .contact-container { flex-direction: column; gap: 28px; }

  .contact-left {
    width: 100%;
    text-align: center;
    align-items: center;
  }

  .phone-wrapper { width: 110px; height: 110px; }
  .contact-image { width: 90px; }
  .contact-title { font-size: 28px; }
  .contact-subtext { font-size: 15px; }
  .contact-info-cards { width: 100%; text-align: left; }

  .contact-form-card {
    width: 100%;
    padding: 28px 20px;
    border-radius: 16px;
  }

  .form-row { flex-direction: column; gap: 0; }

  .submit-btn {
    width: 100%;
    justify-content: center;
    padding: 14px 0;
    font-size: 15px;
  }

  .form-header-row { flex-direction: column; align-items: flex-start; gap: 8px; }
}
</style>
