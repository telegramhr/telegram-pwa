<template>
  <section id="bajadera-widget" class="full flex relative">
    <div class="container flex relative column-full-pad mobile-side-pad">
      <div class="full bajadera-label">Promo</div>
      <div class="full bajadera-grid">
        <a
          v-for="tile in tiles"
          :key="tile.name"
          :href="link"
          target="_blank"
          rel="sponsored noopener"
          class="bajadera-tile"
          :class="'bajadera-tile-' + tile.name"
          @click="trackWidget('click', tile.name)"
        >
          <img
            :src="tile.image"
            :alt="tile.alt"
            loading="lazy"
            width="320"
            height="480"
          />
        </a>
      </div>
    </div>
  </section>
</template>

<script>
import widgetTracking from '~/utils/widgetTracking'

export default {
  name: 'BajaderaWidget',
  mixins: [widgetTracking],
  data() {
    return {
      widgetCategory: 'bajadera',
      link: 'https://www.kras.hr/hr/proizvodi/bombonijere/bajadera',
      tiles: [
        {
          name: 'box',
          alt: 'Kraš Bajadera, blagdanska bombonijera',
          image: require('@/assets/img/widgets/bajadera/box.jpg'),
        },
        {
          name: 'model-2',
          alt: 'Bajadera – neodgodivo dobra',
          image: require('@/assets/img/widgets/bajadera/model-2.jpg'),
        },
        {
          name: 'letters',
          alt: 'Bajadera – neodgodivo dobra',
          image: require('@/assets/img/widgets/bajadera/letters.jpg'),
        },
        {
          name: 'model-1',
          alt: 'Bajadera – neodgodivo dobra',
          image: require('@/assets/img/widgets/bajadera/model-1.jpg'),
        },
        {
          name: 'tree',
          alt: 'Kraš Bajadera, bombonijera u obliku jelke',
          image: require('@/assets/img/widgets/bajadera/tree.jpg'),
        },
      ],
    }
  },
  mounted() {
    this.trackWidget('view', 'impression')
  },
}
</script>

<style>
#bajadera-widget .bajadera-label {
  font-family: 'Barlow', sans-serif;
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-align: right;
  color: #8a8a8a;
  margin-bottom: 8px;
}

#bajadera-widget .bajadera-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

#bajadera-widget .bajadera-tile {
  display: block;
  overflow: hidden;
  aspect-ratio: 2 / 3;
}

#bajadera-widget .bajadera-tile img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

#bajadera-widget .bajadera-tile:hover img {
  transform: scale(1.04);
}

/* Five tiles do not divide into two columns: swipe strip with a peek of the next */
@media (max-width: 767px) {
  #bajadera-widget .bajadera-grid {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: 42%;
    gap: 8px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  #bajadera-widget .bajadera-grid::-webkit-scrollbar {
    display: none;
  }
  #bajadera-widget .bajadera-tile {
    scroll-snap-align: start;
  }
}
</style>
