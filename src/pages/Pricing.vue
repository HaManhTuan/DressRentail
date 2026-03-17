<template>
  <div class="min-h-screen bg-cream py-12">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-12 text-center">
        <h1 class="mb-4 font-display text-5xl font-bold text-charcoal">Pricing</h1>
        <p class="mx-auto max-w-2xl font-body text-lg text-taupe">
          Flexible rental options for every budget
        </p>
      </div>

      <!-- Pricing Tiers -->
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="tier in pricingTiers"
          :key="tier.id"
          class="rounded-2xl border-2 transition-shadow duration-300"
          :class="
            tier.popular
              ? 'border-rose-gold bg-white shadow-luxury-hover'
              : 'border-champagne-dark bg-white shadow-md hover:shadow-lg'
          "
        >
          <!-- Popular Badge -->
          <div
            v-if="tier.popular"
            class="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-rose-gold px-4 py-1 text-sm font-bold text-white"
          >
            Most Popular
          </div>

          <!-- Tier Content -->
          <div class="p-8">
            <h3 class="mb-2 font-display text-2xl font-bold text-charcoal">
              {{ tier.name }}
            </h3>
            <p class="mb-6 font-body text-taupe">{{ tier.description }}</p>

            <!-- Price -->
            <div class="mb-6">
              <span class="font-display text-4xl font-bold text-rose-gold">
                {{ tier.price }}
              </span>
              <span class="font-body text-taupe"> per night</span>
            </div>

            <!-- Features -->
            <ul class="mb-8 space-y-3 font-body">
              <li v-for="feature in tier.features" :key="feature" class="flex items-start gap-3">
                <svg class="mt-1 h-5 w-5 text-rose-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span class="text-charcoal">{{ feature }}</span>
              </li>
            </ul>

            <!-- CTA Button -->
            <button
              type="button"
              class="w-full cursor-pointer rounded-2xl py-3 font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
              :class="
                tier.popular
                  ? 'bg-rose-gold text-white hover:shadow-luxury'
                  : 'border-2 border-rose-gold text-rose-gold hover:bg-rose-gold hover:text-cream'
              "
            >
              Rent Now
            </button>
          </div>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="mt-16">
        <h2 class="mb-8 text-center font-display text-3xl font-bold text-charcoal">
          Frequently Asked Questions
        </h2>
        <div class="grid gap-6 sm:grid-cols-2">
          <div v-for="faq in faqs" :key="faq.id" class="rounded-2xl bg-white p-6 shadow-md">
            <h4 class="mb-2 font-display font-bold text-charcoal">{{ faq.question }}</h4>
            <p class="font-body text-taupe">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const pricingTiers = [
  {
    id: 1,
    name: 'Casual',
    description: 'Perfect for everyday elegance',
    price: '$45-85',
    popular: false,
    features: [
      'One-night rental',
      'Free returns within 3 days',
      'Standard cleaning included',
      'Insurance available'
    ]
  },
  {
    id: 2,
    name: 'Premium',
    description: 'For special occasions',
    price: '$125-200',
    popular: true,
    features: [
      'Up to 3-night rental',
      'Free returns within 5 days',
      'Premium dry cleaning included',
      'VIP insurance included',
      'Personal styling consultation'
    ]
  },
  {
    id: 3,
    name: 'Luxury',
    description: 'Ultimate luxury experience',
    price: '$250-400',
    popular: false,
    features: [
      'Up to 7-night rental',
      'Free returns within 7 days',
      'Luxury preservation service',
      'Premium insurance included',
      'White-glove delivery service',
      'Exclusive private showroom access'
    ]
  }
]

const faqs = [
  {
    id: 1,
    question: 'What is the rental period?',
    answer: 'Rental periods vary by tier - from one night (Casual) to one week (Luxury). Choose what works best for your needs.'
  },
  {
    id: 2,
    question: 'How does return and cleaning work?',
    answer: 'We provide free returns within your tier period. Your dress is professionally cleaned before the next rental.'
  },
  {
    id: 3,
    question: 'Is insurance included?',
    answer: 'Basic insurance is available with all tiers. Premium and Luxury tiers include comprehensive insurance coverage.'
  },
  {
    id: 4,
    question: 'Can I extend my rental?',
    answer: 'Yes! Extensions are available based on availability. Contact our team for extension pricing and availability.'
  }
]
</script>
