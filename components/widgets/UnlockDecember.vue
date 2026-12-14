<template>
  <section id="unlock-december" class="full flex relative">
    <div class="container flex relative column-horizontal-pad mobile-side-pad">
      <div class="full ud-header">
        <a
          :href="landing"
          class="ud-wagons ud-wagons-left"
          aria-hidden="true"
          tabindex="-1"
          @click="trackWidget('click', 'train')"
        >
          <img
            v-for="n in 5"
            :key="'l' + n"
            :src="wagon"
            alt=""
            width="55"
            height="60"
            loading="lazy"
          />
        </a>
        <a
          :href="landing"
          class="ud-title"
          @click="trackWidget('click', 'title')"
        >
          Unlock December
        </a>
        <a
          :href="landing"
          class="ud-wagons ud-wagons-right"
          aria-hidden="true"
          tabindex="-1"
          @click="trackWidget('click', 'train')"
        >
          <img
            v-for="n in 2"
            :key="'r' + n"
            :src="wagon"
            alt=""
            width="57"
            height="60"
            loading="lazy"
          />
          <img
            :src="train"
            alt=""
            class="ud-train"
            width="167"
            height="84"
            loading="lazy"
          />
        </a>
      </div>

      <div class="full ud-strip-wrap">
        <div ref="strip" class="ud-strip" @scroll.passive="onScroll">
          <template v-if="articles.length">
            <a
              v-for="(article, index) in articles"
              :key="article.id"
              :href="article.url"
              :target="isOwnSite(article.url) ? null : '_blank'"
              :rel="isOwnSite(article.url) ? null : 'noopener'"
              class="ud-card"
              @click="trackWidget('click', article.id, index + 1)"
            >
              <div class="ud-image">
                <img
                  v-if="article.image"
                  :src="article.image"
                  :alt="article.imageAlt"
                  width="278"
                  height="203"
                  loading="lazy"
                />
              </div>
              <div class="ud-label">{{ article.label }}</div>
              <h3 class="ud-card-title">{{ article.title }}</h3>
              <p v-if="article.excerpt" class="ud-excerpt">
                {{ article.excerpt }}
              </p>
            </a>
          </template>
          <template v-else>
            <div v-for="n in 4" :key="'p' + n" class="ud-card ud-placeholder">
              <div class="ud-image"></div>
            </div>
          </template>
        </div>
        <button
          v-show="canPrev"
          type="button"
          class="ud-arrow ud-arrow-prev"
          aria-label="Prethodni članci"
          @click="page(-1)"
        >
          <font-awesome-icon :icon="['far', 'chevron-left']" />
        </button>
        <button
          v-show="canNext"
          type="button"
          class="ud-arrow ud-arrow-next"
          aria-label="Sljedeći članci"
          @click="page(1)"
        >
          <font-awesome-icon :icon="['far', 'chevron-right']" />
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import widgetTracking from '~/utils/widgetTracking'

const LANDING = 'https://www.telegram.hr/native/adventski-vodic/'
// Where the next homepage load starts the strip, so that every landing
// article gets its turn in the first, visible slots.
const OFFSET_KEY = 'unlock-december-offset'
const VISIBLE = 4

export default {
  name: 'UnlockDecember',
  mixins: [widgetTracking],
  data() {
    return {
      widgetCategory: 'unlock-december',
      landing: LANDING,
      articles: [],
      canPrev: false,
      canNext: false,
      scrollTracked: false,
      train: require('@/assets/img/widgets/unlock-december/vlak-train.webp'),
      wagon: require('@/assets/img/widgets/unlock-december/vlak-wagon.webp'),
    }
  },
  async mounted() {
    // The homepage HTML is cached, so the rotation has to happen in the browser.
    this.trackWidget('view', 'impression')
    try {
      const { data } = await this.$axios.get('/wcapi/unlock-december')
      if (data.landing) this.landing = data.landing
      this.articles = this.rotate(data.articles || [])
    } catch (e) {
      this.articles = []
    }
    this.$nextTick(this.updateArrows)
    window.addEventListener('resize', this.updateArrows, { passive: true })
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updateArrows)
  },
  methods: {
    rotate(list) {
      if (!list.length) return list
      let offset = 0
      try {
        offset = parseInt(localStorage.getItem(OFFSET_KEY), 10) || 0
        localStorage.setItem(OFFSET_KEY, String(offset + VISIBLE))
      } catch (e) {
        // Storage blocked: start somewhere random instead.
        offset = Math.floor(Math.random() * list.length)
      }
      const start = offset % list.length
      return list.slice(start).concat(list.slice(0, start))
    },
    isOwnSite(url) {
      return /^https?:\/\/(www\.)?telegram\.hr\//.test(url)
    },
    page(direction) {
      const strip = this.$refs.strip
      if (!strip) return
      const card = strip.querySelector('.ud-card')
      const step = card ? card.offsetWidth + 28 : strip.clientWidth
      const perPage = Math.max(1, Math.floor((strip.clientWidth + 28) / step))
      strip.scrollBy({ left: direction * step * perPage, behavior: 'smooth' })
    },
    onScroll() {
      this.updateArrows()
      if (!this.scrollTracked && this.$refs.strip.scrollLeft > 20) {
        this.scrollTracked = true
        this.trackWidget('scroll', 'strip')
      }
    },
    updateArrows() {
      const strip = this.$refs.strip
      if (!strip) return
      this.canPrev = strip.scrollLeft > 4
      this.canNext =
        strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 4
    },
  },
}
</script>

<style>
#unlock-december {
  padding-top: 40px;
  padding-bottom: 24px;
}

#unlock-december .ud-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  position: relative;
  padding-bottom: 11px;
  border-bottom: 2px solid #892926;
  margin-bottom: 32px;
}

#unlock-december .ud-wagons {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  flex: 0 0 auto;
}

#unlock-december .ud-wagons img {
  display: block;
  width: 55px;
  height: 60px;
  max-width: none;
}

#unlock-december .ud-wagons-left {
  padding-left: 6px;
}

#unlock-december .ud-wagons-right img.ud-train {
  width: 167px;
  height: 84px;
  margin-bottom: -1px;
}

#unlock-december .ud-title {
  position: absolute;
  left: 50%;
  bottom: 30px;
  transform: translateX(-50%);
  font-family: 'Lora', serif;
  font-weight: 700;
  font-size: 32px;
  line-height: 1;
  letter-spacing: -0.02em;
  font-feature-settings: 'salt' 1;
  color: #892926;
  white-space: nowrap;
}

#unlock-december .ud-strip-wrap {
  position: relative;
}

#unlock-december .ud-strip {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 3 * 28px) / 4);
  gap: 28px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

#unlock-december .ud-strip::-webkit-scrollbar {
  display: none;
}

#unlock-december .ud-card {
  display: block;
  scroll-snap-align: start;
  color: inherit;
  text-decoration: none;
}

#unlock-december .ud-image {
  aspect-ratio: 278 / 203;
  overflow: hidden;
  background: #e8dacd;
  margin-bottom: 20px;
}

#unlock-december .ud-image img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
  transition: transform 0.6s ease;
}

#unlock-december .ud-card:hover .ud-image img {
  transform: scale(1.04);
}

#unlock-december .ud-label {
  font-family: 'Barlow', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 14px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #ae3737;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 10px;
}

#unlock-december .ud-card-title {
  font-family: 'Lora', serif;
  font-weight: 700;
  font-size: 18px;
  line-height: 25px;
  letter-spacing: -0.02em;
  font-feature-settings: 'salt' 1;
  color: #2d2d2d;
  margin: 0 0 10px;
}

/* same hover as the other homepage titles (style.css .article:hover h2) */
#unlock-december .ud-card-title {
  transition: color 0.2s ease;
}

#unlock-december .ud-card:hover .ud-card-title {
  color: #444;
}

#unlock-december .ud-excerpt {
  font-family: 'Barlow', sans-serif;
  font-size: 16px;
  line-height: 22px;
  letter-spacing: -0.01em;
  color: #6d6762;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

#unlock-december .ud-placeholder {
  min-height: 360px;
}

#unlock-december .ud-arrow {
  position: absolute;
  /* middle of the images: card width (container minus padding and gaps) / 4 */
  top: calc((min(100vw, 1248px) - 48px - 84px) / 4 * 203 / 278 / 2);
  width: 40px;
  height: 40px;
  margin-top: -20px;
  border-radius: 50%;
  border: 0;
  background: #fcf1e7;
  color: #892926;
  font-size: 16px;
  box-shadow: 0 2px 8px rgba(45, 45, 45, 0.2);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

#unlock-december .ud-arrow-prev {
  left: -12px;
}

#unlock-december .ud-arrow-next {
  right: -12px;
}

.dark-mode #unlock-december .ud-card-title {
  color: #fcf1e7;
}

.dark-mode #unlock-december .ud-card:hover .ud-card-title {
  color: #ccc;
}

.dark-mode #unlock-december .ud-excerpt {
  color: #c9c1b9;
}

.dark-mode #unlock-december .ud-arrow {
  background: #2d2d2d;
  color: #fcf1e7;
}

@media (max-width: 1100px) {
  #unlock-december .ud-wagons-left img:nth-child(n + 4) {
    display: none;
  }
}

@media (max-width: 900px) {
  #unlock-december .ud-wagons-left img:nth-child(n + 3),
  #unlock-december .ud-wagons-right img:not(.ud-train) {
    display: none;
  }
}

/* Mobile: swipe strip with 2.2 cards visible, no arrows */
@media (max-width: 767px) {
  #unlock-december {
    padding-top: 24px;
  }
  #unlock-december .ud-header {
    padding-bottom: 8px;
    margin-bottom: 20px;
  }
  /* Two wagons on the left are as wide as the locomotive on the right, and
     everything scales with the screen, so the title sits in the middle
     between them on any phone. */
  #unlock-december .ud-header {
    gap: 2vw;
  }
  #unlock-december .ud-wagons-left {
    padding-left: 0;
    gap: 2vw;
  }
  #unlock-december .ud-wagons img {
    width: 9vw;
    height: 9.8vw;
  }
  #unlock-december .ud-wagons-right img.ud-train {
    width: 20vw;
    height: 10vw;
  }
  #unlock-december .ud-title {
    position: static;
    transform: none;
    flex: 1 1 auto;
    min-width: 0;
    text-align: center;
    font-size: 5.6vw;
    margin-bottom: 2.4vw;
  }
  /* the strip runs to the screen edge, cards still snap to the side padding */
  #unlock-december .ud-strip {
    grid-auto-columns: calc((100% - 8vw - 2 * 12px) / 2.2);
    gap: 12px;
    margin: 0 -4vw;
    padding: 0 4vw;
    scroll-padding: 0 4vw;
  }
  #unlock-december .ud-card-title {
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  #unlock-december .ud-image {
    margin-bottom: 12px;
  }
  #unlock-december .ud-label {
    font-size: 12px;
    line-height: 12px;
    margin-bottom: 8px;
  }
  #unlock-december .ud-card-title {
    font-size: 15px;
    line-height: 20px;
    margin-bottom: 0;
  }
  #unlock-december .ud-excerpt {
    display: none;
  }
  #unlock-december .ud-placeholder {
    min-height: 220px;
  }
  #unlock-december .ud-arrow {
    display: none !important;
  }
}
</style>
