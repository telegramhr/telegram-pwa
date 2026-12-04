<template>
  <transition name="fade">
    <div
      v-show="show"
      class="full center"
      :class="[softwall ? 'softwall' : '']"
      data-nosnippet
    >
      <div class="xp-popup">
        <div
          v-if="softwall"
          class="getmeouttahere-btn center clickable"
          @click="show = false"
        >
          <font-awesome-icon :icon="['fas', 'times']"></font-awesome-icon>
        </div>
        <div class="xp-box">
          <img
            class="xp-bg"
            src="@/assets/img/pretplata/blagdani-2026/hero-bg.webp"
            alt=""
            aria-hidden="true"
          />
          <img
            class="xp-ornament xp-ornament--left"
            src="@/assets/img/pretplata/blagdani-2026/hero-ornaments.webp"
            width="683"
            height="821"
            alt=""
            aria-hidden="true"
          />
          <img
            class="xp-ornament xp-ornament--right"
            src="@/assets/img/pretplata/blagdani-2026/hero-ornaments.webp"
            width="683"
            height="821"
            alt=""
            aria-hidden="true"
          />
          <img
            class="xp-tablet"
            src="@/assets/img/pretplata/blagdani-2026/hero-tablet.webp"
            width="409"
            height="313"
            alt=""
            aria-hidden="true"
          />
          <img
            class="xp-phone"
            src="@/assets/img/pretplata/blagdani-2026/hero-phone.webp"
            width="237"
            height="346"
            alt=""
            aria-hidden="true"
          />
          <img
            class="xp-logo"
            src="@/assets/img/telegram_logo_white.svg"
            alt="Telegram"
          />
          <div class="xp-content">
            <div class="xp-text">
              <p class="xp-title">{{ title }}</p>
              <p class="xp-subtitle" v-html="subtitle"></p>
            </div>
            <TgButton
              class="xp-cta"
              variant="white"
              :href="ctaLink"
              @click.prevent="start"
            >
              {{ cta }}
            </TgButton>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
/*
 * Blagdanska akcija 2026 — 50% popusta
 *
 * Opened by dispatching `intext_blagdani_26` on window. Every text can be
 * overridden through event.detail:
 *   window.dispatchEvent(new CustomEvent('intext_blagdani_26', {
 *     detail: { title, subtitle, cta, cta_link, softwall }
 *   }))
 * `subtitle` is HTML; wrap the highlighted part in <strong>.
 * A newline in `title` is kept as a line break.
 */
export default {
  name: 'IntextBlagdani26',
  data() {
    return {
      show: false,
      softwall: true,
      title: 'Započnite godinu\ninformirani',
      subtitle:
        'Neovisno novinarstvo.<br>Razotkrivene afere. <strong>50% popusta.</strong>',
      cta: 'Iskoristite blagdanski popust',
      ctaLink: '/pretplata/50-popust',
    }
  },
  mounted() {
    window.addEventListener('intext_blagdani_26', this.load)
  },
  destroyed() {
    window.removeEventListener('intext_blagdani_26', this.load)
  },
  methods: {
    start() {
      this.$store.commit('pretplata/setLastArticle', this.$route.path)
      if (this.ctaLink) {
        window.open(this.ctaLink, '_blank')
      } else {
        this.$router.push('/pretplata')
      }
    },
    load(e) {
      // subscribers never see the offer, whatever the campaign targeting says
      if (this.$store.state.user.access?.length) {
        return
      }
      if (e.detail) {
        this.title = e.detail.title ?? this.title
        this.subtitle = e.detail.subtitle ?? this.subtitle
        this.cta = e.detail.cta ?? this.cta
        this.ctaLink = e.detail.cta_link ?? this.ctaLink
        this.softwall = e.detail.softwall ?? false
      }
      this.triggerShow()
    },
    triggerShow() {
      if (this.show) {
        return
      }
      const el = document.getElementById('piano-content')
      if (this.softwall) {
        this.show = true
        this.$emit('show')
      }
      if (el) {
        this.show = true
        if (!this.softwall) {
          el.parentNode.removeChild(el)
          document
            .querySelector('#article-content p:last-child')
            .classList.add('premium-fade-out')
        }
      }
    },
  },
}
</script>

<style scoped>
/*
 * Figma "Pretplata Landing — Active"
 *   mobile  node 2694:1483 — 320x480
 *   desktop node 2675:1138 — 900x600
 * Background, garland and devices are the landing hero's renders
 * (HeroBlagdani). The tablet render carries transparent shadow margins, so
 * its box sits up/left of the Figma layer box and runs wider; the phone
 * render was fitted to the Figma frame by pixel diff.
 * Body copy is Inter in Figma; the site does not load Inter, so it uses
 * Barlow like the landing does.
 */
.softwall {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  box-sizing: border-box;
  overflow: hidden;
  max-width: 100% !important;
}
.xp-popup {
  position: relative;
  width: 100%;
  max-width: 320px;
}
.getmeouttahere-btn {
  width: 2rem;
  height: 2rem;
  background-color: #999;
  color: #fff;
  z-index: 6;
  border-radius: 1rem;
  position: absolute;
  top: -1rem;
  right: -1rem;
}
.xp-box {
  position: relative;
  width: 320px;
  max-width: 100%;
  height: 480px;
  max-height: 85vh;
  margin: 0 auto;
  overflow: hidden;
  background-color: #051729;
  color: #fff;
}
.xp-box img {
  position: absolute;
  display: block;
  max-width: none;
  height: auto;
  pointer-events: none;
}
.xp-bg {
  top: 0;
  left: calc(50% - 560.1px);
  width: 1120.2px;
  height: 480px !important;
  object-fit: cover;
}
.xp-ornament {
  top: -26.4px;
  width: 219.5px;
  height: 264px !important;
  opacity: 0.7;
  mix-blend-mode: lighten;
}
.xp-ornament--left {
  left: calc(50% - 258.8px);
}
.xp-ornament--right {
  left: calc(50% + 39.3px);
  transform: scaleX(-1);
}
.xp-tablet {
  top: 279px;
  left: calc(50% - 45.1px);
  width: 237.8px;
}
.xp-phone {
  top: 315.9px;
  left: calc(50% - 141px);
  width: 114.4px;
}
.xp-logo {
  top: 32px;
  left: calc(50% - 48px);
  width: 96px;
}
.xp-content {
  position: absolute;
  top: 83px;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  width: 280px;
  transform: translateX(-50%);
}
.xp-text {
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: 100%;
  text-align: center;
}
.xp-title {
  margin: 0;
  font-family: 'Lora', serif;
  font-weight: 500;
  font-size: 26px;
  line-height: 30px;
  letter-spacing: -0.195px;
  white-space: pre-line;
  color: #fff;
}
.xp-subtitle {
  margin: 0;
  font-family: 'Barlow', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 22px;
  color: #fff;
}
.xp-subtitle ::v-deep strong {
  font-weight: 400;
  color: #a7ffab;
}
.xp-box .xp-cta {
  height: 33.54px;
  padding: 0 9.58px;
  border: none;
  border-radius: 4.79px;
  font-size: 10.78px;
  line-height: 14.38px;
}
.xp-cta ::v-deep .tg-button__label {
  padding: 0 3.59px;
}

@media screen and (min-width: 768px) {
  .xp-popup {
    /* 1px at >= 932 (900 + the softwall gutters); below that the whole
       frame shrinks with the viewport so it still fits at 768 */
    --u: min(1px, calc((100vw - 32px) / 900));
    max-width: 900px;
  }
  .xp-box {
    width: 100%;
    height: calc(600 * var(--u));
  }
  .xp-bg {
    left: calc(-250.12 * var(--u));
    width: calc(1400.24 * var(--u));
    height: 100% !important;
  }
  .xp-ornament {
    width: calc(399.15 * var(--u));
    height: calc(480 * var(--u)) !important;
  }
  .xp-ornament--left {
    top: calc(-48 * var(--u));
    left: calc(-179.6 * var(--u));
  }
  .xp-ornament--right {
    top: calc(20 * var(--u));
    left: calc(680.5 * var(--u));
  }
  .xp-tablet {
    top: calc(156.8 * var(--u));
    left: calc(558.8 * var(--u));
    width: calc(456 * var(--u));
  }
  .xp-phone {
    top: calc(297.9 * var(--u));
    left: calc(419.9 * var(--u));
    width: calc(212.1 * var(--u));
  }
  .xp-logo {
    top: calc(105 * var(--u));
    left: calc(64 * var(--u));
    width: calc(130 * var(--u));
  }
  .xp-content {
    top: calc(50% + 27.1 * var(--u));
    left: calc(64 * var(--u));
    align-items: flex-start;
    gap: calc(32 * var(--u));
    width: calc(420 * var(--u));
    transform: translateY(-50%);
  }
  .xp-text {
    gap: calc(28 * var(--u));
    text-align: left;
  }
  /* Figma trims both text boxes to cap height / baseline; the negative
     margins take the same space out without clipping wrapped lines */
  .xp-title {
    margin: calc(-12.8 * var(--u)) 0 calc(-11 * var(--u));
    font-size: calc(52 * var(--u));
    line-height: calc(60 * var(--u));
    letter-spacing: calc(-0.39 * var(--u));
    white-space: pre;
  }
  .xp-subtitle {
    margin: calc(-8.8 * var(--u)) 0;
    font-size: calc(20 * var(--u));
    line-height: calc(28 * var(--u));
  }
  .xp-subtitle ::v-deep strong {
    font-weight: 600;
  }
  .xp-box .xp-cta {
    height: calc(47.19 * var(--u));
    padding: 0 calc(13.48 * var(--u));
    border-radius: calc(6.74 * var(--u));
    font-size: calc(15.17 * var(--u));
    line-height: calc(20.23 * var(--u));
  }
  .xp-cta ::v-deep .tg-button__label {
    padding: 0 calc(5.06 * var(--u));
  }
}
</style>
