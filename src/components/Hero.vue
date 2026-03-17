<template>
  <section class="relative overflow-hidden bg-cream" v-scroll-reveal>
    <div class="mx-auto flex max-w-7xl flex-col-reverse gap-10 px-4 py-16 md:flex-row md:items-center md:gap-16 md:py-24 lg:px-8">
      <!-- Text Column -->
      <div class="flex flex-1 flex-col justify-center gap-6">
        <div class="space-y-6 animated fadeInUp">
          <p class="text-sm font-semibold tracking-widest text-taupe uppercase">Luxury Rental</p>
          <h1 class="text-4xl font-display font-bold tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
            Choose elegance. <span class="text-rose-gold">Rent the moment.</span>
          </h1>
          <p class="max-w-xl font-body text-lg leading-relaxed text-taupe">
            Curated luxury fashion for your most unforgettable nights. Browse premium collections and rent high-end pieces with a seamless booking experience.
          </p>
        </div>

        <div class="flex flex-wrap gap-4">
          <button
            type="button"
            class="relative overflow-hidden rounded-2xl bg-rose-gold px-8 py-4 font-semibold text-white shadow-luxury transition-all duration-300 hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2 focus:ring-offset-cream"
            @click="onRentNow"
          >
            <span class="relative z-10">Rent Now</span>
            <span class="shimmer absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-700"></span>
          </button>

          <button
            type="button"
            class="rounded-2xl border border-rose-gold bg-white/60 px-8 py-4 font-semibold text-charcoal transition hover:bg-white hover:text-rose-gold"
            @click="onExplore"
          >
            Explore Collections
          </button>
        </div>
      </div>

      <!-- Image Column -->
      <div class="flex flex-1 items-stretch justify-center">
        <div class="grid grid-cols-2 grid-rows-2 gap-4 rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1520975917088-55fb57b6f826?auto=format&fit=crop&w=800&q=80"
            alt="Luxury dress 1"
            class="h-56 w-56 rounded-3xl object-cover shadow-lg" />
          <img
            src="https://images.unsplash.com/photo-1520975890023-b152d4bfc6c7?auto=format&fit=crop&w=800&q=80"
            alt="Luxury dress 2"
            class="h-56 w-56 rounded-3xl object-cover shadow-lg" />
          <img
            src="https://images.unsplash.com/photo-1532990703739-8b4b4dcd0da2?auto=format&fit=crop&w=800&q=80"
            alt="Luxury dress 3"
            class="col-span-2 h-72 w-full rounded-3xl object-cover shadow-lg" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const onRentNow = () => {
  router.push('/products')
}

const onExplore = () => {
  router.push('/collections')
}
</script>

<style scoped>
@keyframes shimmer {
  0% {
    transform: translateX(-120%) skewX(12deg);
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
  100% {
    transform: translateX(120%) skewX(12deg);
    opacity: 0;
  }
}

button:hover .shimmer {
  animation: shimmer 1.5s ease-in-out;
}
</style>
