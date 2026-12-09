<template>
  <!-- Print-subscription widget (Telegram Tisak), goal-reached version: the campaign
       collected all the subscribers it needed, so this is static markup, no countdown
       and no progress request. -->
  <section class="tgc" aria-labelledby="tgc-title">
    <div class="tgc__inner">
      <div class="tgc__art">
        <img
          src="/img/tisak-countdown/covers-1200.webp"
          srcset="
            /img/tisak-countdown/covers-640.webp   640w,
            /img/tisak-countdown/covers-1200.webp 1200w
          "
          sizes="(max-width: 759px) 270px, 280px"
          width="1200"
          height="949"
          alt="Naslovnice dnevnog tiskanog Telegrama"
        />
      </div>
      <div class="tgc__text">
        <h2 id="tgc-title" class="tgc__title">
          Čitatelji odlučili! Telegram <span class="tgc__br"></span>pokreće
          dnevne novine
        </h2>
        <p class="tgc__lead">
          Prikupili smo sve potrebne pretplatnike.
          <span class="tgc__nowrap">Hvala vam.</span>
        </p>
      </div>
      <div class="tgc__action">
        <p class="tgc__goal">
          <svg class="tgc__goal-icon" viewBox="0 0 48 48" aria-hidden="true">
            <circle
              cx="24"
              cy="24"
              r="22.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M14.5 24.5 L21 31 L34 17.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>100 %</span>
        </p>
        <p class="tgc__label">potrebnih pretplatnika</p>
        <TgButton
          class="tgc__cta"
          href="/pretplata/telegram-tisak/?utm_source=countdown_widget&utm_medium=direct&utm_campaign=telegram_tisak"
          rel=""
          >Pretplatite se</TgButton
        >
        <p class="tgc__note">Ako želite primati tiskani Telegram</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'TisakCountdown',
}
</script>

<style scoped>
/* Desktop (≥ 1200 px): headline | 100 % + button | covers.
   Tablet (760–1023 px): headline and covers side by side, 100 % and button below.
   Phone (< 760 px): stacked and centred, without the lead line. */
.tgc {
  --tgc-red: #ae3737;
  --tgc-red-dark: #962e2e;
  --tgc-green: #2e7a4f;
  --tgc-beige: #e6dbce;
  --tgc-ink: #121212;
  --tgc-grey: #5f5f5f;
  box-sizing: border-box;
  width: 100%;
  max-width: 1200px;
  margin: 20px auto 28px;
  background: var(--tgc-beige);
  color: var(--tgc-ink);
  font-family: Barlow, Arial, sans-serif;
  overflow: hidden;
}
.tgc *,
.tgc *::before,
.tgc *::after {
  box-sizing: inherit;
}
.tgc__nowrap {
  white-space: nowrap;
}
.tgc__br {
  display: block;
}

.tgc__inner {
  display: grid;
  grid-template-columns: 520px minmax(0, 1fr) 280px;
  grid-template-areas: 'text action art';
  column-gap: 28px;
  align-items: center;
  padding: 50px 8px 50px 44px;
}
.tgc__text {
  grid-area: text;
}
.tgc__action {
  grid-area: action;
}
.tgc__art {
  grid-area: art;
  margin: -22px 0 -26px; /* the artwork has transparent room for shadows */
}
.tgc__art img {
  display: block;
  width: 100%;
  height: auto;
}

/* always two compact lines: "Čitatelji odlučili! Telegram / pokreće dnevne novine" */
.tgc__title {
  margin: 0;
  font: 700 36px/1.16 Lora, Georgia, serif;
  letter-spacing: -0.005em;
  color: var(--tgc-ink);
  white-space: nowrap;
}
.tgc__lead {
  margin: 14px 0 0;
  font: 300 20px/1.4 Barlow, Arial, sans-serif;
  color: var(--tgc-grey);
}

.tgc__action {
  padding-left: 28px;
  border-left: 1px solid #c9b9a7;
  text-align: center;
}
.tgc__goal {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.22em;
  margin: 0;
  font: 700 62px/1 Lora, Georgia, serif;
  color: var(--tgc-green);
  letter-spacing: -0.02em;
  font-variant-numeric: lining-nums;
  white-space: nowrap;
}
.tgc__goal-icon {
  position: relative;
  top: 0.02em;
  flex: none;
  width: 0.74em;
  height: 0.74em;
}
.tgc__label {
  margin: 6px 0 0;
  font: 400 15px/1.3 Barlow, Arial, sans-serif;
  color: var(--tgc-green);
  white-space: nowrap;
}
.tgc__note {
  margin: 10px 0 0;
  font: 400 15px/1.3 Barlow, Arial, sans-serif;
  color: var(--tgc-grey);
}

/* TgButton, recoloured to the campaign red and sized as in the design */
.tgc__cta.tg-button {
  display: flex;
  width: 100%;
  height: 54px;
  margin: 18px 0 0;
  border-radius: 999px;
  background: var(--tgc-red);
  font-size: 18px;
  letter-spacing: 0.03em;
}
.tgc__cta.tg-button:hover,
.tgc__cta.tg-button:focus-visible {
  background: var(--tgc-red-dark);
  color: #fff;
}
.tgc__cta.tg-button:focus-visible {
  outline: 2px solid var(--tgc-ink);
  outline-offset: 3px;
}

@media (max-width: 1199px) {
  .tgc__inner {
    grid-template-columns: minmax(0, 1fr) 270px 230px;
    padding: 40px 8px 40px 36px;
  }
  .tgc__title {
    font-size: 30px;
  }
  .tgc__lead {
    font-size: 17px;
  }
  .tgc__goal {
    font-size: 54px;
  }
  .tgc__art {
    margin: -14px 0 -18px;
  }
}

@media (max-width: 1099px) {
  .tgc__title {
    font-size: 28px;
  }
}

@media (max-width: 1023px) {
  .tgc {
    margin: 16px 0 24px;
  }
  .tgc__inner {
    grid-template-columns: minmax(0, 1fr) 250px;
    grid-template-areas: 'text art' 'action art';
    column-gap: 24px;
    padding: 24px 20px 24px 28px;
  }
  .tgc__text {
    align-self: end;
  }
  .tgc__lead {
    font-size: 16px;
  }
  /* 2×2: 100 % | button, label | note */
  .tgc__action {
    align-self: start;
    display: grid;
    grid-template-columns: auto auto;
    grid-template-areas: 'goal cta' 'label note';
    justify-content: start;
    align-items: center;
    column-gap: 40px;
    row-gap: 6px;
    margin-top: 22px;
    padding: 0;
    border: 0;
    text-align: left;
  }
  .tgc__goal {
    grid-area: goal;
    justify-content: flex-start;
    font-size: 40px;
  }
  .tgc__label {
    grid-area: label;
    margin: 0;
    font-size: 14px;
  }
  .tgc__cta.tg-button {
    grid-area: cta;
    width: auto;
    height: 46px;
    margin: 0;
    padding: 0 30px;
    font-size: 16px;
  }
  .tgc__note {
    grid-area: note;
    margin: 0;
    text-align: center;
    font-size: 13px;
  }
}

@media (max-width: 899px) {
  .tgc__inner {
    grid-template-columns: minmax(0, 1fr) 190px;
  }
}

@media (max-width: 759px) {
  .tgc {
    margin: 10px 0 16px;
  }
  .tgc__inner {
    display: block;
    padding: 6px 16px 20px;
    text-align: center;
  }
  .tgc__art {
    margin: 0 auto -10px;
    max-width: 270px;
  }
  .tgc__title {
    font-size: min(26px, calc((100vw - 32px) / 13));
  }
  .tgc__lead {
    display: none;
  }
  .tgc__action {
    display: block;
    margin: 0;
    text-align: center;
  }
  .tgc__goal {
    justify-content: center;
    margin-top: 14px;
  }
  .tgc__label {
    margin-top: 6px;
    white-space: normal;
  }
  .tgc__cta.tg-button {
    width: 100%;
    max-width: 360px;
    margin: 14px auto 0;
    padding: 0;
  }
  .tgc__note {
    margin-top: 8px;
    font-size: 14px;
  }
}
</style>
