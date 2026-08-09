<template>
  <div class="membership-container">

    <p class="intro-text">
      We welcome skaters ages 5 and up who are interested in short track speedskating. Most new members
      begin with a Learn to Skate background (typically Basic Skills Level 3 or above), although skaters
      with hockey, figure skating, or inline skating experience are equally welcome. If you're unsure
      whether you're ready, just reach out—we're happy to help.
    </p>

    <p class="intro-text">Getting started is easy:</p>

    <div class="steps">

      <!-- STEP 1 -->
      <div class="step-block">
        <div class="step-heading">
          <div class="step-num">Step 1</div>
          <h3 class="step-title">Schedule a Tryout</h3>
        </div>

        <p class="body-text">
          Email <a href="mailto:info@gardenstatespeedskating.com" class="green-link">info@gardenstatespeedskating.com</a>
          to let us know you're interested. <strong>Your first session is on us!</strong>
        </p>

        <p class="body-text">
          Once we receive your inquiry, we'll help schedule your tryout during one of our regular training
          sessions (see <router-link to="/calendar" class="green-link">Calendar</router-link>) and send you
          everything you need to prepare, including arrival instructions and what to expect.
        </p>

        <p class="body-text">Before your tryout, please complete the following online forms:</p>

        <ul class="org-list">
          <li>
            <a href="https://y7sbgui6.forms.app/uss-1-day-1-dollar" target="_blank" rel="noopener noreferrer" class="green-link">
              USS One-Day / One-Dollar Membership
            </a>
          </li>
          <li>
            <a href="https://y7sbgui6.forms.app/gss-release-and-waiver-form" target="_blank" rel="noopener noreferrer" class="green-link">
              GSS Liability Waiver
            </a>
          </li>
        </ul>
      </div>

      <!-- STEP 2 -->
      <div class="step-block">
        <div class="step-heading">
          <div class="step-num">Step 2</div>
          <h3 class="step-title">Join the Club</h3>
        </div>

        <p class="body-text">
          After your tryout, we'll help you choose the training plan that's right for you and guide you
          through the registration process.
        </p>

        <p class="body-text">
          New members are also eligible for our special <strong>10-Session Introductory Package</strong>—be
          sure to ask us for details!
        </p>

        <p class="body-text">You'll then become a member of:</p>

        <ul class="org-list">
          <li>
            <span >U.S. Speedskating (USS)</span> —
            Your national governing body for the sport and your membership in Team USA.
            <a href="https://usspeedskating.sport80.com/login" target="_blank" rel="noopener noreferrer" class="green-link">Register online through USS</a>.
          </li>
          <li>
            <span>Middle Atlantic Speedskating Association (MASA)</span> —
            Our regional speedskating association. MASA registration is handled by GSS, so no additional action is required.
          </li>
          <li>
            <span>Garden State Speedskating Club (GSS)</span> —
            We'll help you select the training program that's right for you and provide guidance on purchasing the appropriate equipment as your skating journey progresses.
          </li>
        </ul>
      </div>

      <!-- STEP 3 -->
      <div class="step-block">
        <div class="step-heading">
          <div class="step-num">Step 3</div>
          <h3 class="step-title">Enjoy the Journey</h3>
        </div>

        <p class="body-text">
          Browse our <router-link to="/faq" class="green-link">Frequently Asked Questions</router-link>
          to learn more about the sport, then get on the ice, make new friends, and enjoy the exciting
          journey of short track speedskating!
        </p>
      </div>

    </div>

    <!-- GUEST SKATERS -->
    <div class="notice">
      <div class="notice-title">Guest Skaters Welcome</div>
      <p class="body-text">
        Visiting from another club or interested in practicing with us? Guest skaters are always welcome.
      </p>
      <p class="body-text">
        For any questions, please contact us at
        <a href="mailto:info@gardenstatespeedskating.com" class="green-link italic">
          <strong>info@gardenstatespeedskating.com</strong>
        </a>
      </p>
    </div>

  </div>
</template>

<script>
export default {
  name: "MembershipTypes",
};
</script>

<style scoped>
.membership-container {
  max-width: 860px;
  margin: 0 auto;
  padding: 40px 24px;
  font-family: "Inter", sans-serif;
  color: #1a1a1a;
}

.intro-text {
  font-size: 17px;
  line-height: 1.75;
  margin-bottom: 16px;
  color: #1a1a1a;
}

/* STEP BLOCK */
.steps {
  margin-bottom: 40px;
}

.step-block {
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid #e8f5e0;
}

.step-block:last-child {
  border-bottom: none;
  margin-bottom: 16px;
  padding-bottom: 0;
}

.step-heading {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.step-num {
  background: #1B5E20;
  color: #ffffff;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 20px;
  white-space: nowrap;
  letter-spacing: 0.5px;
}

.step-title {
  font-family: "Inter", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
}

.body-text {
  font-size: 17px;
  line-height: 1.75;
  margin-bottom: 10px;
  color: #1a1a1a;
}

/* ORG BLOCKS */
.org-block {
  margin-bottom: 20px;
  padding-left: 16px;
  border-left: 3px solid #6ab446;
}

.org-name {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #1B5E20;
  margin-bottom: 6px;
}

/* LIST */
.org-list {
  list-style: disc;
  padding-left: 32px;
  margin: 8px 0 16px;
}

.org-list li {
  font-size: 17px;
  line-height: 1.75;
  margin-bottom: 8px;
}

/* NOTICE */
.notice {
  background: #f3fae8;
  border: 1px solid #c8e6a0;
  border-radius: 14px;
  padding: 20px 24px;
  margin-top: 4px;
}

.notice-title {
  font-family: "Inter", sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #1B5E20;
  margin-bottom: 12px;
}

/* LINKS */
.green-link {
  color: #6ab446;
  text-decoration: none;
  font-weight: 500;
}

.green-link:hover {
  text-decoration: underline;
  color: #1B5E20;
}

.italic { font-style: italic; }

/* MOBILE */
@media (max-width: 768px) {
  .membership-container { padding: 24px 16px; }

  .intro-text,
  .body-text,
  .org-list li { font-size: 15px; }

  .step-title { font-size: 18px; }
  .org-name { font-size: 15px; }
  .step-block { margin-bottom: 28px; padding-bottom: 28px; }
  .notice { padding: 18px 16px; }
}
</style>