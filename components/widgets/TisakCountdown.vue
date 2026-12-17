<template>
  <!-- Print-subscription widget (Telegram Tisak), "Napokon." campaign: launch date of
       the printed daily. Static markup, no countdown and no progress request. -->
  <section class="tgc" aria-labelledby="tgc-title">
    <div class="tgc__inner">
      <div class="tgc__art">
        <img
          src="/img/tisak-countdown/newspaper-990.webp"
          srcset="
            /img/tisak-countdown/newspaper-640.webp 640w,
            /img/tisak-countdown/newspaper-990.webp 990w
          "
          sizes="(max-width: 759px) 360px, (max-width: 1023px) 40vw, 300px"
          width="990"
          height="820"
          alt=""
        />
      </div>
      <div class="tgc__text">
        <h2 id="tgc-title" class="tgc__title">Napokon.</h2>
        <p class="tgc__lead">
          Od 11. siječnja. Na svim kioscima i Vašim vratima.
        </p>
      </div>
      <div class="tgc__action">
        <TgButton
          class="tgc__cta"
          href="/pretplata/telegram-tisak/?utm_source=countdown_widget&utm_medium=direct&utm_campaign=telegram_tisak"
          rel=""
          >Pretplatite se</TgButton
        >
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
/* Desktop (≥ 1024 px): newspaper | "Napokon." + date line | button.
   Tablet (760–1023 px): newspaper beside the text, button under the text.
   Phone (< 760 px): stacked and centred, like the poster. */
.tgc {
  --tgc-bg: #fcf1e7; /* the newspaper image has this background baked in */
  --tgc-red: #ae3737;
  --tgc-red-dark: #962e2e;
  --tgc-ink: #121212;
  --tgc-text: #363636;
  box-sizing: border-box;
  width: 100%;
  max-width: 1200px;
  margin: 20px auto 28px;
  background: var(--tgc-bg);
  color: var(--tgc-ink);
  overflow: hidden;
}
.tgc *,
.tgc *::before,
.tgc *::after {
  box-sizing: inherit;
}

.tgc__inner {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr) auto;
  grid-template-areas: 'art text action';
  column-gap: 36px;
  align-items: center;
  padding: 30px 44px 30px 24px;
}
.tgc__art {
  grid-area: art;
  margin: -8px 0 -6px;
}
.tgc__art img {
  display: block;
  width: 100%;
  height: auto;
}

/* The type scales with the text column (cqi); the px sizes in the font
   shorthands are the fallback for browsers without container units. */
.tgc__text {
  grid-area: text;
  container-type: inline-size;
}
.tgc__title {
  margin: 0;
  font: 700 72px/0.88 Lora, Georgia, serif;
  font-size: min(128px, 22.5cqi);
  letter-spacing: -0.022em;
  color: var(--tgc-ink);
}
.tgc__lead {
  margin: 22px 0 0;
  font: 400 28px/1.06 Lora, Georgia, serif;
  font-size: min(46px, 8.6cqi);
  letter-spacing: -0.01em;
  text-wrap: balance;
  color: var(--tgc-text);
}
.tgc__action {
  grid-area: action;
}

/* TgButton, recoloured to the campaign red and sized as in the design.
   Its label has 4px side padding of its own, so paddings here are 4px less. */
.tgc__cta.tg-button {
  height: 56px;
  padding: 0 36px;
  border-radius: 3px;
  background: var(--tgc-red);
  box-shadow: none;
  font-size: 16px;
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
    grid-template-columns: 280px minmax(0, 1fr) auto;
    column-gap: 32px;
    padding: 20px 36px 20px 24px;
  }
  .tgc__lead {
    margin-top: 18px;
  }
  .tgc__cta.tg-button {
    padding: 0 26px;
  }
}

@media (max-width: 1099px) {
  .tgc__inner {
    grid-template-columns: 250px minmax(0, 1fr) auto;
    column-gap: 28px;
  }
  .tgc__cta.tg-button {
    padding: 0 20px;
  }
}

@media (max-width: 1023px) {
  .tgc {
    margin: 16px 0 24px;
  }
  .tgc__inner {
    grid-template-columns: minmax(0, 43fr) minmax(0, 57fr);
    grid-template-areas: 'art text' 'art action';
    column-gap: 28px;
    padding: 30px 32px 30px 20px;
  }
  .tgc__art {
    margin: 0;
  }
  .tgc__text {
    align-self: end;
  }
  .tgc__title {
    font-size: min(116px, 22.5cqi);
  }
  .tgc__lead {
    margin-top: 16px;
    font-size: min(40px, 8.6cqi);
  }
  .tgc__action {
    align-self: start;
    margin-top: 24px;
  }
  .tgc__cta.tg-button {
    height: 52px;
    padding: 0 32px;
  }
}

@media (max-width: 759px) {
  /* sized from the widget, not the viewport: the page wrapper adds side margins */
  .tgc {
    container-type: inline-size;
    margin: 10px 0 16px;
  }
  .tgc__inner {
    display: flex;
    flex-direction: column;
    padding: 22px 16px 24px;
    text-align: center;
  }
  /* title and lead become flex items, so the newspaper can sit between them */
  .tgc__text {
    display: contents;
  }
  .tgc__title {
    position: relative; /* keeps the "p" above the opaque newspaper image */
    z-index: 1;
    order: 1;
    font-size: min(96px, calc((100vw - 64px) / 4.4));
    font-size: min(96px, calc((100cqi - 32px) / 4.4));
  }
  .tgc__art {
    order: 2;
    width: 100%;
    max-width: 360px;
    margin: 8px auto 14px;
  }
  .tgc__lead {
    order: 3;
    margin: 0;
    font-size: min(32px, calc((100vw - 64px) / 11.5));
    font-size: min(32px, calc((100cqi - 32px) / 11.5));
  }
  .tgc__action {
    order: 4;
    align-self: stretch;
    margin: 0;
  }
  .tgc__cta.tg-button {
    display: flex;
    width: 100%;
    max-width: 360px;
    height: 48px;
    margin: 24px auto 0;
    padding: 0;
  }
}
</style>
