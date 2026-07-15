<template>
  <div class="membership-container">

    <p class="intro-text">
      We offer world class short track speedskating training to beginners through advanced
      speed skaters ages 5 and up. Short-track speedskating can be learned at any age,
      regardless of experience. Hockey, inline or figure skating experience is helpful but not
      required. Our members include 5 year old aspiring tiny tots to 70+ year young multiple
      national records holder. Joining is easy, just follow these basic first steps:
    </p>

    <div class="steps">

      <p class="step">
        <strong>1. Contact <a href="mailto:info@gardenstatespeedskating.com" class="green-link">info@gardenstatespeedskating.com</a> to let us know you are coming down preferably</strong>
      </p>

      <p class="step">
        <strong>2. "Come &amp; Try It" with us in any of our ice sessions (See <router-link to="/schedule" class="green-link">CALENDAR</router-link>). The first two sessions are on us!</strong>
      </p>

      <p class="body-text">
        Upon receiving your Tryout request, we will email you to confirm your tryout schedule along with
        detail instructions for you to prepare for the first tryout session. IMPORTANT – Please read,
        complete and sign the following two forms online prior to your tryout session:
        <a href="https://y7sbgui6.forms.app/uss-1-day-1-dollar" target="_blank" rel="noopener noreferrer" class="green-link">USS 1-Day-1-Dollar form,</a> and
        <a href="https://y7sbgui6.forms.app/gss-release-and-waiver-form" target="_blank" rel="noopener noreferrer" class="green-link">GSS waiver form</a>
      </p>

      <p class="step"><strong>3. Become a member of the following organizations:</strong></p>

      <ul class="org-list">
        <li>
          <strong>US Speedskating ("USS") – You are Team USA.</strong>
          <a href="https://usspeedskating.sport80.com/login" target="_blank" rel="noopener noreferrer" class="green-link"> Click here to register online.</a>
        </li>
        <li>
          <strong>Middle Atlantic Speedskating Association ("MASA") – our regional speed skating
          association. MASA membership is handled by GSS club, no action from members is required.</strong>
        </li>
        <li>
          <strong>Garden State Speedskating ("GSS"):</strong>
          <ul class="sub-list">
            <li>Read and sign the <a href="https://y7sbgui6.forms.app/gss-release-and-waiver-form" target="_blank" rel="noopener noreferrer" class="green-link">GSSC waiver form</a>.</li>
            <li>We will help you to select training plans, and acquire your speed skating gears.</li>
          </ul>
        </li>
      </ul>

      <p class="step">
        <strong>4. Browse <router-link to="/faq" class="green-link">FAQs</router-link> for more information about the sports. Get on the ice and have fun!</strong>
      </p>

    </div>

    <div class="notice">
      <p>
        <strong>* Membership to these organization is required so that our club insurance covers you while you
        are skating and participating our practices. All GSS members must present valid membership
        information before you can step on ice to skate.</strong>
      </p>
      <p>USS membership starts on 7/1 each year.</p>
      <p>GSS membership cycle runs from 9/1 to 8/31, Fall/Winter season from Sept-March,</p>
      <p>Spring/Summer season from April-August.</p>
      <p><strong>* GSS always welcomes guest skaters to visit us and practice with us.</strong></p>
      <p>Please contact us at <a href="mailto:info@gardenstatespeedskating.com" class="green-link italic"><strong>info@gardenstatespeedskating.com</strong></a></p>
      <p>🛒 Looking for skating equipment? <a href="https://gardenstateracing.com" target="_blank" rel="noopener noreferrer" class="green-link">Visit Garden State Racing</a></p>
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
  margin-bottom: 20px;
  color: #1a1a1a;
}

.steps {
  margin-bottom: 32px;
}

.step {
  font-size: 17px;
  line-height: 1.75;
  margin-bottom: 8px;
}

.body-text {
  font-size: 17px;
  line-height: 1.75;
  margin-bottom: 16px;
  color: #1a1a1a;
}

.org-list {
  list-style: disc;
  padding-left: 32px;
  margin: 8px 0 16px;
}

.org-list li {
  font-size: 17px;
  line-height: 1.75;
  margin-bottom: 10px;
}

.sub-list {
  list-style: disc;
  padding-left: 24px;
  margin-top: 6px;
}

.sub-list li {
  font-size: 17px;
  line-height: 1.75;
  margin-bottom: 4px;
}

.notice {
  margin-top: 32px;
  font-size: 17px;
  line-height: 1.75;
  color: #1a1a1a;
}

.notice p {
  margin-bottom: 4px;
}

.green-link {
  color: #6ab446;
  text-decoration: none;
  font-weight: 500;
}

.green-link:hover {
  text-decoration: underline;
}

.italic {
  font-style: italic;
}

@media (max-width: 768px) {
  .membership-container {
    padding: 24px 16px;
  }

  .intro-text,
  .step,
  .body-text,
  .org-list li,
  .sub-list li,
  .notice {
    font-size: 15px;
  }
}
</style>