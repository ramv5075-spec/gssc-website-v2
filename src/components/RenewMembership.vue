<template>
  <!-- <div class="renew-container">
    <div class="renew-content">
      <div class="renew-left">
        <img src="../assets/Renew.svg" class="renew-icon" />

        <h2 class="renew-title">Renew Your Membership</h2>

        <p class="renew-text">
          Membership renewals are a key part of staying active in the Garden State Skating Club.
          All members must renew their membership by 
          <span class="bold">June 30th</span>, ensuring there’s no break in their skating journey.
        </p>
      </div>

      <div class="renew-right">
        <button class="renew-btn">RENEW MEMBERSHIP</button>
      </div>

    </div>

  </div> -->
</template>

<script>
export default {
  name: "RenewMembership"
};
</script>

<style scoped>
/* MAIN WRAPPER */
.renew-container {
  width: 100%;
}

.renew-content {
  background: #FEF3EF;
  border: 1px solid #F3D4D2;
  border-radius: 12px;
  padding: 48px 64px 48px 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* LEFT SIDE */
.renew-left {
  max-width: 65%;
}

.renew-icon {
  width: 48px;
  margin-bottom: 12px;
}

.renew-title {
  font-family: "Inter";
  font-size: 32px;
  font-weight: 600;
  color: #2A333C;
  margin-bottom: 16px;
}

.renew-text {
  font-family: "Inter";
  font-size: 18px;
  color: #666;
  line-height: 1.6;
}

.bold {
  font-weight: 600;
  color: #333;
}

/* RIGHT BUTTON */
.renew-right {
  display: flex;
  align-items: center;
}

.renew-btn {
  padding: 14px 32px;
  border: 1px solid #E14A3F;
  background: transparent;
  border-radius: 6px;
  font-family: "Inter";
  font-weight: 600;
  color: #E14A3F;
  cursor: pointer;
  transition: 0.2s ease;
}

.renew-btn:hover {
  background: #D56752;
  color: white;
}

/* MOBILE VIEW */
@media (max-width: 768px) {
  .renew-container {
    /* padding: 0 20px; */
  }

  .renew-content {
    flex-direction: column;
    text-align: center;
    gap: 20px;
    padding: 30px;
  }

  .renew-left {
    max-width: 100%;
  }

  .renew-title {
    font-size: 24px;
  }

  .renew-text {
    font-size: 16px;
  }

  .renew-btn {
    width: 100%;
  }
}
</style>