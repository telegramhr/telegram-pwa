<template>
  <transition name="fade">
    <div
      v-show="show"
      class="full center"
      :class="[softwall ? 'softwall' : '']"
      data-nosnippet
    >
      <div class="gp-popup">
        <div
          v-if="softwall"
          class="getmeouttahere-btn center clickable"
          @click="show = false"
        >
          <font-awesome-icon :icon="['fas', 'times']"></font-awesome-icon>
        </div>
        <div class="gp-box">
          <img
            class="gp-bg gp-bg--mobile"
            src="@/assets/img/pretplata/poklon-2026/popup-texture-mobile.webp"
            width="696"
            height="1236"
            alt=""
            aria-hidden="true"
          />
          <img
            class="gp-gift"
            src="@/assets/img/pretplata/poklon-2026/popup-gift-mobile.webp"
            width="560"
            height="618"
            alt=""
            aria-hidden="true"
          />
          <img
            class="gp-bg gp-bg--desktop"
            src="@/assets/img/pretplata/poklon-2026/cta.webp"
            width="1440"
            height="810"
            alt=""
            aria-hidden="true"
          />
          <img
            class="gp-logo"
            src="@/assets/img/telegram_logo_white.svg"
            alt="Telegram"
          />
          <div class="gp-content">
            <div class="gp-text">
              <p class="gp-title">{{ title }}</p>
              <p class="gp-subtitle" v-html="subtitle"></p>
            </div>
            <TgButton
              class="gp-cta"
              variant="red"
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
 * Blagdanska akcija 2026 — poklon pretplata
 *
 * Opened by dispatching `intext_blagdani_26_poklon` on window. Every text
 * can be overridden through event.detail:
 *   window.dispatchEvent(new CustomEvent('intext_blagdani_26_poklon', {
 *     detail: { title, subtitle, cta, cta_link, softwall }
 *   }))
 * `subtitle` is HTML; wrap the old price in <s>.
 */
export default {
  name: 'IntextBlagdani26Poklon',
  data() {
    return {
      show: false,
      softwall: true,
      title: 'Darujte poklon koji se otvara svaki dan',
      subtitle: 'Već od <s>79 €</s> 39 € godišnje',
      cta: 'Poklonite pretplatu',
      ctaLink: '/pretplata/poklon-popust',
    }
  },
  mounted() {
    window.addEventListener('intext_blagdani_26_poklon', this.load)
  },
  destroyed() {
    window.removeEventListener('intext_blagdani_26_poklon', this.load)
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
 *   mobile  node 2694:1462 — 320x480, texture turned 90deg, gift below the copy
 *   desktop node 2675:1391 — 900x600, the landing's final-CTA artwork
 *           (poklon-2026/cta.webp) 1066.67px wide at x = -56.67
 * The mobile texture and gift crop are pre-rotated / pre-cropped from the
 * Figma fills. The price line is Inter in Figma; the site does not load
 * Inter, so it uses Barlow like the landing does.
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
.gp-popup {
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
.gp-box {
  position: relative;
  width: 320px;
  max-width: 100%;
  height: 480px;
  max-height: 85vh;
  margin: 0 auto;
  overflow: hidden;
  background-color: #0f3b2d;
  color: #fff;
}
.gp-box img {
  position: absolute;
  display: block;
  max-width: none;
  pointer-events: none;
}
.gp-bg--mobile {
  top: -21.33px;
  left: calc(50% - 172px);
  width: 347.56px;
  height: 617.88px;
}
.gp-gift {
  top: 269px;
  left: calc(50% - 142px);
  width: 280px;
  height: 308.78px;
}
.gp-bg--desktop {
  display: none !important;
}
.gp-logo {
  top: 61px;
  left: calc(50% - 48px);
  width: 96px;
  height: auto;
}
.gp-content {
  position: absolute;
  top: 107px;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  width: 280px;
  transform: translateX(-50%);
}
.gp-text {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  text-align: center;
}
.gp-title {
  margin: 0;
  font-family: 'Lora', serif;
  font-weight: 500;
  font-size: 28px;
  line-height: 30px;
  letter-spacing: -0.21px;
  color: #fff;
}
.gp-subtitle {
  margin: 0;
  font-family: 'Barlow', sans-serif;
  font-weight: 600;
  font-size: 13px;
  line-height: 17px;
  color: #fff;
}
.gp-subtitle ::v-deep s {
  font-weight: 400;
  color: rgba(255, 255, 255, 0.55);
  text-decoration: line-through;
}
.gp-box .gp-cta {
  padding: 10.37px 19.01px;
  border: none;
  border-radius: 7.78px;
  font-size: 12.1px;
  line-height: 16.42px;
  box-shadow: 0 2.59px 7.78px rgba(0, 0, 0, 0.25);
}
.gp-cta ::v-deep .tg-button__label {
  padding: 0;
}

@media screen and (min-width: 768px) {
  .gp-popup {
    /* 1px at >= 932 (900 + the softwall gutters); below that the whole
       frame shrinks with the viewport so it still fits at 768 */
    --u: min(1px, calc((100vw - 32px) / 900));
    max-width: 900px;
  }
  .gp-box {
    width: 100%;
    height: calc(600 * var(--u));
  }
  .gp-bg--mobile,
  .gp-gift {
    display: none !important;
  }
  .gp-bg--desktop {
    display: block !important;
    top: 0;
    left: calc(-56.67 * var(--u));
    width: calc(1066.67 * var(--u));
    height: 100%;
  }
  .gp-logo {
    top: calc(76 * var(--u));
    left: calc(78 * var(--u));
    width: calc(130.96 * var(--u));
  }
  .gp-content {
    top: calc(50% - 0.13 * var(--u));
    left: calc(78 * var(--u));
    align-items: flex-start;
    gap: calc(26 * var(--u));
    width: calc(454 * var(--u));
    transform: translateY(-50%);
  }
  .gp-text {
    gap: calc(13.97 * var(--u));
    text-align: left;
  }
  .gp-title {
    font-size: calc(48 * var(--u));
    line-height: calc(56 * var(--u));
    letter-spacing: calc(-0.36 * var(--u));
  }
  .gp-subtitle {
    font-size: calc(19.55 * var(--u));
    line-height: calc(22.7 * var(--u));
  }
  .gp-box .gp-cta {
    padding: calc(15.39 * var(--u)) calc(26.76 * var(--u));
    border-radius: calc(11.37 * var(--u));
    font-size: calc(17.39 * var(--u));
    line-height: calc(23.41 * var(--u));
    box-shadow: 0 calc(4.01 * var(--u)) calc(11.37 * var(--u))
      rgba(0, 0, 0, 0.25);
  }
}
</style>
